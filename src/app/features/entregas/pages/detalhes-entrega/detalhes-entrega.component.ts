import { CommonModule } from "@angular/common";
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
  signal,
} from "@angular/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { ActivatedRoute, Router, RouterModule } from "@angular/router";

// PrimeNG Imports
import { ConfirmationService, MessageService } from "primeng/api";
import { ButtonModule } from "primeng/button";
import { CardModule } from "primeng/card";
import { ConfirmDialogModule } from "primeng/confirmdialog";
import { DialogModule } from "primeng/dialog";
import { DropdownModule } from "primeng/dropdown";
import { InputTextModule } from "primeng/inputtext";
import { InputTextareaModule } from "primeng/inputtextarea";
import { ProgressSpinnerModule } from "primeng/progressspinner";
import { TagModule } from "primeng/tag";
import { TimelineModule } from "primeng/timeline";
import { ToastModule } from "primeng/toast";

// Serviços e modelos
import {
  AtualizacaoStatusEntrega,
  Entrega,
  StatusEntrega,
} from "../../models/entrega.model";
import { EntregaService } from "../../services/entrega.service";

@Component({
  selector: "app-detalhes-entrega",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    CardModule,
    ButtonModule,
    InputTextModule,
    InputTextareaModule,
    DropdownModule,
    TagModule,
    ProgressSpinnerModule,
    TimelineModule,
    DialogModule,
    ToastModule,
    ConfirmDialogModule,
  ],
  providers: [MessageService, ConfirmationService],
  templateUrl: "./detalhes-entrega.component.html",
  styleUrls: ["./detalhes-entrega.component.scss"],
})
export class DetalhesEntregaComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly entregaService = inject(EntregaService);
  private readonly messageService = inject(MessageService);
  private readonly confirmationService = inject(ConfirmationService);

  // Signals
  readonly loading = signal<boolean>(false);
  readonly entrega = signal<Entrega | null>(null);

  // Variáveis para atualização de status
  novoStatus: StatusEntrega | null = null;
  observacaoStatus: string = "";

  // Opções para dropdown de status
  statusOptions = [
    { label: "Pendente", value: "Pendente" },
    { label: "Em Preparação", value: "Em Preparação" },
    { label: "Coletado", value: "Coletado" },
    { label: "Em Rota", value: "Em Rota" },
    { label: "Entregue", value: "Entregue" },
    { label: "Cancelada", value: "Cancelada" },
    { label: "Devolvida", value: "Devolvida" },
    { label: "Extraviada", value: "Extraviada" },
  ];

  ngOnInit(): void {
    this.carregarEntrega();
  }

  private carregarEntrega(): void {
    const id = Number(this.route.snapshot.paramMap.get("id"));
    if (id) {
      this.loading.set(true);
      this.entregaService.getEntregaPorId(id).subscribe({
        next: (entrega) => {
          if (entrega) {
            this.entrega.set(entrega);
          } else {
            this.messageService.add({
              severity: "error",
              summary: "Erro",
              detail: "Entrega não encontrada",
            });
            this.router.navigate(["/entregas"]);
          }
          this.loading.set(false);
        },
        error: (error) => {
          this.messageService.add({
            severity: "error",
            summary: "Erro",
            detail: "Erro ao carregar entrega",
          });
          this.loading.set(false);
        },
      });
    }
  }

  atualizarStatus(): void {
    if (!this.novoStatus || !this.entrega()) {
      return;
    }

    const atualizacao: AtualizacaoStatusEntrega = {
      id: this.entrega()!.id,
      novoStatus: this.novoStatus,
      observacao: this.observacaoStatus,
    };

    this.loading.set(true);
    this.entregaService.atualizarStatusEntrega(atualizacao).subscribe({
      next: (entrega) => {
        if (entrega) {
          this.entrega.set(entrega);
          this.messageService.add({
            severity: "success",
            summary: "Sucesso",
            detail: `Status atualizado para ${this.novoStatus}`,
          });
          this.novoStatus = null;
          this.observacaoStatus = "";
        }
        this.loading.set(false);
      },
      error: (error) => {
        this.messageService.add({
          severity: "error",
          summary: "Erro",
          detail: "Erro ao atualizar status",
        });
        this.loading.set(false);
      },
    });
  }

  editarEntrega(): void {
    // Implementar navegação para edição
    console.log("Editar entrega:", this.entrega()?.id);
  }

  imprimirEtiqueta(): void {
    // Implementar impressão de etiqueta
    console.log("Imprimir etiqueta:", this.entrega()?.id);
    this.messageService.add({
      severity: "info",
      summary: "Impressão",
      detail: "Funcionalidade de impressão será implementada",
    });
  }

  enviarEmail(): void {
    // Implementar envio de e-mail
    console.log("Enviar e-mail:", this.entrega()?.id);
    this.messageService.add({
      severity: "info",
      summary: "E-mail",
      detail: "Funcionalidade de e-mail será implementada",
    });
  }

  confirmarCancelamento(): void {
    this.confirmationService.confirm({
      message: `Tem certeza que deseja cancelar a entrega #${
        this.entrega()?.id
      }?`,
      header: "Confirmar Cancelamento",
      icon: "pi pi-exclamation-triangle",
      accept: () => {
        this.cancelarEntrega();
      },
    });
  }

  cancelarEntrega(): void {
    if (!this.entrega()) return;

    const atualizacao: AtualizacaoStatusEntrega = {
      id: this.entrega()!.id,
      novoStatus: "Cancelada",
      observacao: "Entrega cancelada pelo usuário",
    };

    this.loading.set(true);
    this.entregaService.atualizarStatusEntrega(atualizacao).subscribe({
      next: (entrega) => {
        if (entrega) {
          this.entrega.set(entrega);
          this.messageService.add({
            severity: "success",
            summary: "Sucesso",
            detail: "Entrega cancelada com sucesso",
          });
        }
        this.loading.set(false);
      },
      error: (error) => {
        this.messageService.add({
          severity: "error",
          summary: "Erro",
          detail: "Erro ao cancelar entrega",
        });
        this.loading.set(false);
      },
    });
  }

  getStatusSeverity(
    status: StatusEntrega | null | undefined
  ): "success" | "info" | "warning" | "danger" | "secondary" {
    if (!status) return "secondary";

    const severities: Record<
      StatusEntrega,
      "success" | "info" | "warning" | "danger" | "secondary"
    > = {
      Pendente: "warning",
      "Em Preparação": "info",
      Coletado: "info",
      "Em Rota": "success",
      Entregue: "success",
      Cancelada: "danger",
      Devolvida: "warning",
      Extraviada: "danger",
    };
    return severities[status] || "secondary";
  }

  getPrioridadeSeverity(
    prioridade: string | null | undefined
  ): "success" | "info" | "warning" | "danger" | "secondary" {
    if (!prioridade) return "secondary";

    const severities: Record<
      string,
      "success" | "info" | "warning" | "danger" | "secondary"
    > = {
      Baixa: "success",
      Normal: "info",
      Alta: "warning",
      Urgente: "danger",
    };
    return severities[prioridade] || "secondary";
  }
}
