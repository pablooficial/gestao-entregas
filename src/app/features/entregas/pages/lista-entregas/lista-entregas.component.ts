import { CommonModule } from "@angular/common";
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
  signal,
} from "@angular/core";
import { FormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";

// PrimeNG Imports
import { ConfirmationService, MessageService } from "primeng/api";
import { ButtonModule } from "primeng/button";
import { CardModule } from "primeng/card";
import { ConfirmDialogModule } from "primeng/confirmdialog";
import { DropdownModule } from "primeng/dropdown";
import { InputGroupModule } from "primeng/inputgroup";
import { InputGroupAddonModule } from "primeng/inputgroupaddon";
import { InputTextModule } from "primeng/inputtext";
import { ProgressSpinnerModule } from "primeng/progressspinner";
import { TableModule } from "primeng/table";
import { TagModule } from "primeng/tag";
import { TooltipModule } from "primeng/tooltip";

// Serviços e modelos
import {
  Entrega,
  FiltroEntrega,
  StatusEntrega,
} from "../../models/entrega.model";
import { EntregaService } from "../../services/entrega.service";

@Component({
  selector: "app-lista-entregas",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    TableModule,
    ButtonModule,
    InputGroupModule,
    InputGroupAddonModule,
    InputTextModule,
    DropdownModule,
    TagModule,
    CardModule,
    ProgressSpinnerModule,
    TooltipModule,
    ConfirmDialogModule,
  ],
  templateUrl: "./lista-entregas.component.html",
  styleUrls: ["./lista-entregas.component.scss"],
  providers: [MessageService, ConfirmationService],
})
export class ListaEntregasComponent implements OnInit {
  private readonly entregaService = inject(EntregaService);

  // Signals para estado reativo
  private readonly _filtros = signal<FiltroEntrega>({
    status: "",
    busca: "",
    prioridade: "",
    cidade: "",
  });

  // Computed values
  readonly filtros = this._filtros.asReadonly();
  readonly loading = this.entregaService.loading;
  readonly entregasFiltradas = this.entregaService.entregasFiltradas;

  // Opções para filtros
  statusOptions = [
    { label: "Todos os Status", value: "" },
    { label: "Pendente", value: "Pendente" },
    { label: "Em Preparação", value: "Em Preparação" },
    { label: "Coletado", value: "Coletado" },
    { label: "Em Rota", value: "Em Rota" },
    { label: "Entregue", value: "Entregue" },
    { label: "Cancelada", value: "Cancelada" },
    { label: "Devolvida", value: "Devolvida" },
    { label: "Extraviada", value: "Extraviada" },
  ];

  prioridadeOptions = [
    { label: "Todas as Prioridades", value: "" },
    { label: "Baixa", value: "Baixa" },
    { label: "Normal", value: "Normal" },
    { label: "Alta", value: "Alta" },
    { label: "Urgente", value: "Urgente" },
  ];

  ngOnInit(): void {
    // Carregar dados iniciais
    this.entregaService.getEntregas().subscribe();
  }

  aplicarFiltros(): void {
    this.entregaService.getEntregasComFiltro(this._filtros()).subscribe();
  }

  limparFiltros(): void {
    this._filtros.set({
      status: "",
      busca: "",
      prioridade: "",
      cidade: "",
    });
    this.entregaService.resetarFiltros();
    this.entregaService.getEntregas().subscribe();
  }

  getStatusSeverity(
    status: StatusEntrega
  ):
    | "success"
    | "info"
    | "warning"
    | "danger"
    | "secondary"
    | "contrast"
    | undefined {
    switch (status) {
      case "Entregue":
        return "success";
      case "Em Rota":
        return "info";
      case "Coletado":
        return "info";
      case "Em Preparação":
        return "warning";
      case "Pendente":
        return "warning";
      case "Cancelada":
        return "danger";
      case "Devolvida":
        return "danger";
      case "Extraviada":
        return "danger";
      default:
        return "secondary";
    }
  }

  getPrioridadeSeverity(
    prioridade: string
  ):
    | "success"
    | "info"
    | "warning"
    | "danger"
    | "secondary"
    | "contrast"
    | undefined {
    switch (prioridade) {
      case "Baixa":
        return "success";
      case "Normal":
        return "info";
      case "Alta":
        return "warning";
      case "Urgente":
        return "danger";
      default:
        return "secondary";
    }
  }

  isEntregaAtrasada(entrega: Entrega): boolean {
    const hoje = new Date();
    const dataEstimada = new Date(entrega.dataEstimadaEntrega);
    return hoje > dataEstimada && entrega.status !== "Entregue";
  }

  recarregarEntregas(): void {
    this.entregaService.getEntregas().subscribe();
  }

  editarEntrega(entrega: Entrega): void {
    // Implementar navegação para edição
    console.log("Editar entrega:", entrega);
  }

  confirmarExclusao(entrega: Entrega): void {
    // Implementar confirmação de exclusão
    console.log("Confirmar exclusão:", entrega);
  }

  mostrarFiltrosAvancados(): void {
    // Implementar modal de filtros avançados
    console.log("Mostrar filtros avançados");
  }

  mostrarCidadesDisponiveis(): void {
    // Implementar modal com lista de cidades
    console.log("Mostrar cidades disponíveis");
  }
}
