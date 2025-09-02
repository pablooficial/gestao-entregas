import { CommonModule } from "@angular/common";
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
} from "@angular/core";
import { RouterModule } from "@angular/router";

// PrimeNG Imports
import { ConfirmationService, MessageService } from "primeng/api";
import { ButtonModule } from "primeng/button";
import { CardModule } from "primeng/card";
import { DialogModule } from "primeng/dialog";
import { ProgressSpinnerModule } from "primeng/progressspinner";
import { TableModule } from "primeng/table";
import { TagModule } from "primeng/tag";
import { ToastModule } from "primeng/toast";
import { TooltipModule } from "primeng/tooltip";

// Serviços e modelos
import { Entrega } from "../../models/entrega.model";
import { EntregaService } from "../../services/entrega.service";

@Component({
  selector: "app-entregas-em-rota",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    RouterModule,
    CardModule,
    ButtonModule,
    TableModule,
    TagModule,
    ProgressSpinnerModule,
    TooltipModule,
    DialogModule,
    ToastModule,
  ],
  providers: [MessageService, ConfirmationService],
  templateUrl: "./entregas-em-rota.component.html",
  styleUrls: ["./entregas-em-rota.component.scss"],
})
export class EntregasEmRotaComponent {
  private readonly entregaService = inject(EntregaService);
  private readonly messageService = inject(MessageService);

  // Signals
  readonly loading = this.entregaService.loading;
  readonly entregasEmRota = computed(() => {
    return this.entregaService.entregas().filter((e) => e.status === "Em Rota");
  });

  readonly estatisticasEmRota = computed(() => {
    const entregas = this.entregasEmRota();
    const hoje = new Date().toISOString().split("T")[0];

    return {
      totalEmRota: entregas.length,
      entregasHoje: entregas.filter((e) => e.dataEnvio === hoje).length,
      tempoMedioEntrega: 2.5, // Implementar cálculo real
      entregadoresAtivos: new Set(
        entregas.map((e) => e.entregador?.id).filter(Boolean)
      ).size,
    };
  });

  recarregarEntregas(): void {
    this.entregaService.getEntregas().subscribe();
  }

  verDetalhes(entrega: Entrega): void {
    // Implementar navegação para detalhes
    console.log("Ver detalhes:", entrega.id);
  }

  ligarCliente(entrega: Entrega): void {
    // Implementar funcionalidade de ligação
    console.log("Ligar para:", entrega.cliente.telefone);
    this.messageService.add({
      severity: "info",
      summary: "Ligação",
      detail: `Ligando para ${entrega.cliente.nome}`,
    });
  }

  verNoMapa(entrega: Entrega): void {
    // Implementar visualização no mapa
    console.log("Ver no mapa:", entrega.id);
    this.messageService.add({
      severity: "info",
      summary: "Mapa",
      detail: "Funcionalidade de mapa será implementada",
    });
  }
}
