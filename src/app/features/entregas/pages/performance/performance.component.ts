import { CommonModule } from "@angular/common";
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
} from "@angular/core";
import { FormsModule } from "@angular/forms";
import { ConfirmationService, MessageService } from "primeng/api";
import { ButtonModule } from "primeng/button";
import { CardModule } from "primeng/card";
import { ChartModule } from "primeng/chart";
import { ConfirmDialogModule } from "primeng/confirmdialog";
import { DropdownModule } from "primeng/dropdown";
import { InputGroupModule } from "primeng/inputgroup";
import { InputGroupAddonModule } from "primeng/inputgroupaddon";
import { ProgressBarModule } from "primeng/progressbar";
import { ToastModule } from "primeng/toast";
import { EntregaService } from "../../services/entrega.service";

@Component({
  selector: "app-performance",
  templateUrl: "./performance.component.html",
  styleUrls: ["./performance.component.scss"],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ButtonModule,
    CardModule,
    ChartModule,
    ConfirmDialogModule,
    DropdownModule,
    InputGroupModule,
    InputGroupAddonModule,
    ProgressBarModule,
    ToastModule,
  ],
  providers: [MessageService, ConfirmationService],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PerformanceComponent {
  private readonly entregaService = inject(EntregaService);
  private readonly messageService = inject(MessageService);
  private readonly confirmationService = inject(ConfirmationService);

  // Signals
  readonly loading = this.entregaService.loading;

  // Variáveis de controle
  periodoSelecionado = "30dias";
  tipoEficiencia = "geral";
  criterioRanking = "eficiencia";

  // Opções para dropdowns
  periodoOptions = [
    { label: "Últimos 7 dias", value: "7dias" },
    { label: "Últimos 30 dias", value: "30dias" },
    { label: "Últimos 90 dias", value: "90dias" },
    { label: "Este ano", value: "ano" },
  ];

  tipoEficienciaOptions = [
    { label: "Eficiência Geral", value: "geral" },
    { label: "No Prazo", value: "prazo" },
    { label: "Satisfação", value: "satisfacao" },
  ];

  criterioRankingOptions = [
    { label: "Por Eficiência", value: "eficiencia" },
    { label: "Por Entregas", value: "entregas" },
    { label: "Por Satisfação", value: "satisfacao" },
    { label: "Por Tempo Médio", value: "tempo" },
  ];

  // Opções dos gráficos
  opcoesGraficoEficiencia = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
      },
    },
  };

  opcoesGraficoTempo = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  opcoesGraficoRegiao = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
      },
    },
    scales: {
      r: {
        beginAtZero: true,
        max: 100,
      },
    },
  };

  // Computed values
  readonly metricasPerformance = computed(() => {
    const entregas = this.entregaService.entregas();
    const total = entregas.length;
    const entregues = entregas.filter(
      (e: any) => e.status === "Entregue"
    ).length;

    return {
      eficienciaGeral: total > 0 ? Math.round((entregues / total) * 100) : 0,
      tempoMedioEntrega: 2.5,
      satisfacaoCliente: 4.2,
      produtividade: 15,
      entregasNoPrazo: Math.round(entregues * 0.85),
      entregasAtrasadas: Math.round(entregues * 0.15),
      taxaDevolucao: 3.2,
      utilizacaoCapacidade: 78,
    };
  });

  readonly dadosGraficoEficiencia = computed(() => {
    const labels = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
    const eficiencia = [85, 88, 92, 89, 91, 87, 90];

    return {
      labels,
      datasets: [
        {
          label: "Eficiência (%)",
          data: eficiencia,
          borderColor: "#36A2EB",
          backgroundColor: "rgba(54, 162, 235, 0.1)",
          tension: 0.4,
          fill: true,
        },
      ],
    };
  });

  readonly dadosGraficoTempo = computed(() => {
    const labels = ["0-2h", "2-4h", "4-6h", "6-8h", "8-12h", "12h+"];
    const quantidade = [25, 35, 20, 12, 6, 2];

    return {
      labels,
      datasets: [
        {
          label: "Quantidade de Entregas",
          data: quantidade,
          backgroundColor: "#4BC0C0",
        },
      ],
    };
  });

  readonly dadosGraficoRegiao = computed(() => {
    const labels = [
      "Eficiência",
      "Velocidade",
      "Satisfação",
      "Produtividade",
      "Qualidade",
    ];
    const sp = [85, 90, 88, 92, 87];
    const rj = [82, 85, 86, 88, 84];
    const bh = [88, 87, 89, 85, 90];

    return {
      labels,
      datasets: [
        {
          label: "São Paulo",
          data: sp,
          borderColor: "#36A2EB",
          backgroundColor: "rgba(54, 162, 235, 0.2)",
        },
        {
          label: "Rio de Janeiro",
          data: rj,
          borderColor: "#FF6384",
          backgroundColor: "rgba(255, 99, 132, 0.2)",
        },
        {
          label: "Belo Horizonte",
          data: bh,
          borderColor: "#4BC0C0",
          backgroundColor: "rgba(75, 192, 192, 0.2)",
        },
      ],
    };
  });

  readonly rankingEntregadores = computed(() => {
    return [
      {
        nome: "João Silva",
        veiculo: "Moto Honda CG 150",
        entregas: 45,
        eficiencia: 95,
        tempoMedio: 2.1,
        satisfacao: 4.8,
        pontuacao: 92,
      },
      {
        nome: "Maria Santos",
        veiculo: "Van Fiat Fiorino",
        entregas: 38,
        eficiencia: 92,
        tempoMedio: 2.3,
        satisfacao: 4.6,
        pontuacao: 89,
      },
      {
        nome: "Pedro Costa",
        veiculo: "Moto Yamaha YBR 125",
        entregas: 42,
        eficiencia: 88,
        tempoMedio: 2.5,
        satisfacao: 4.4,
        pontuacao: 85,
      },
      {
        nome: "Ana Oliveira",
        veiculo: "Van Renault Kangoo",
        entregas: 35,
        eficiencia: 90,
        tempoMedio: 2.2,
        satisfacao: 4.7,
        pontuacao: 87,
      },
      {
        nome: "Carlos Ferreira",
        veiculo: "Moto Suzuki GS 125",
        entregas: 40,
        eficiencia: 85,
        tempoMedio: 2.8,
        satisfacao: 4.2,
        pontuacao: 82,
      },
    ];
  });

  // Métodos
  atualizarMetricas(): void {
    console.log("Atualizar métricas:", this.periodoSelecionado);
  }

  atualizarGraficoEficiencia(): void {
    console.log("Atualizar gráfico de eficiência:", this.tipoEficiencia);
  }

  atualizarRanking(): void {
    console.log("Atualizar ranking:", this.criterioRanking);
  }

  gerarRelatorio(): void {
    this.messageService.add({
      severity: "success",
      summary: "Relatório",
      detail: "Relatório de performance gerado com sucesso!",
    });
  }

  getStars(rating: number): number[] {
    return Array(Math.floor(rating)).fill(0);
  }

  getEmptyStars(rating: number): number[] {
    return Array(5 - Math.floor(rating)).fill(0);
  }

  getPositionClass(position: number): string {
    if (position === 1) return "primeiro";
    if (position === 2) return "segundo";
    if (position === 3) return "terceiro";
    return "outros";
  }

  calcularPercentualNoPrazo(): number {
    const metricas = this.metricasPerformance();
    const total = metricas.entregasNoPrazo + metricas.entregasAtrasadas;
    return total > 0 ? Math.round((metricas.entregasNoPrazo / total) * 100) : 0;
  }

  calcularPercentualAtrasadas(): number {
    const metricas = this.metricasPerformance();
    const total = metricas.entregasNoPrazo + metricas.entregasAtrasadas;
    return total > 0
      ? Math.round((metricas.entregasAtrasadas / total) * 100)
      : 0;
  }
}
