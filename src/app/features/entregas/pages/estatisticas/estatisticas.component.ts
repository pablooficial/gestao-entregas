import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

// PrimeNG Imports
import { ConfirmationService, MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { CalendarModule } from 'primeng/calendar';
import { CardModule } from 'primeng/card';
import { ChartModule } from 'primeng/chart';
import { DropdownModule } from 'primeng/dropdown';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { ToastModule } from 'primeng/toast';

// Serviços e modelos
import { EntregaService } from '../../services/entrega.service';

@Component({
  selector: 'app-estatisticas',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    FormsModule,
    CardModule,
    ButtonModule,
    ChartModule,
    DropdownModule,
    CalendarModule,
    ProgressSpinnerModule,
    ToastModule,
  ],
  providers: [MessageService, ConfirmationService],
  templateUrl: './estatisticas.component.html',
  styleUrls: ['./estatisticas.component.scss'],
})
export class EstatisticasComponent {
  private readonly entregaService = inject(EntregaService);
  private readonly messageService = inject(MessageService);

  // Signals
  readonly loading = this.entregaService.loading;
  readonly estatisticas = this.entregaService.estatisticas;

  // Variáveis de controle
  periodoSelecionado = '30dias';
  tipoGraficoStatus = 'pie';
  periodoTendencia = '7dias';

  // Opções para dropdowns
  periodoOptions = [
    { label: 'Últimos 7 dias', value: '7dias' },
    { label: 'Últimos 30 dias', value: '30dias' },
    { label: 'Últimos 90 dias', value: '90dias' },
    { label: 'Este ano', value: 'ano' },
  ];

  tipoGraficoOptions = [
    { label: 'Pizza', value: 'pie' },
    { label: 'Barras', value: 'bar' },
    { label: 'Doughnut', value: 'doughnut' },
  ];

  periodoTendenciaOptions = [
    { label: '7 dias', value: '7dias' },
    { label: '30 dias', value: '30dias' },
    { label: '90 dias', value: '90dias' },
  ];

  // Opções dos gráficos
  opcoesGraficoStatus = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          usePointStyle: true,
          padding: 20,
        },
      },
    },
  };

  opcoesGraficoTendencia = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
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
        position: 'top',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  // Computed values para gráficos
  readonly dadosGraficoStatus = computed(() => {
    const stats = this.estatisticas();
    if (!stats) return { labels: [], datasets: [] };

    const labels = stats.entregasPorStatus.map(item => item.status);
    const data = stats.entregasPorStatus.map(item => item.quantidade);
    const colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF'];

    return {
      labels,
      datasets: [
        {
          data,
          backgroundColor: colors,
          borderWidth: 2,
          borderColor: '#fff',
        },
      ],
    };
  });

  readonly dadosGraficoTendencia = computed(() => {
    // Dados mock para tendência
    const labels = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
    const entregas = [12, 19, 15, 25, 22, 18, 24];
    const receitas = [1200, 1900, 1500, 2500, 2200, 1800, 2400];

    return {
      labels,
      datasets: [
        {
          label: 'Entregas',
          data: entregas,
          borderColor: '#36A2EB',
          backgroundColor: 'rgba(54, 162, 235, 0.1)',
          tension: 0.4,
        },
        {
          label: 'Receita (R$)',
          data: receitas,
          borderColor: '#4BC0C0',
          backgroundColor: 'rgba(75, 192, 192, 0.1)',
          tension: 0.4,
          yAxisID: 'y1',
        },
      ],
    };
  });

  readonly dadosGraficoRegiao = computed(() => {
    // Dados mock para regiões
    const labels = ['São Paulo', 'Rio de Janeiro', 'Belo Horizonte', 'Brasília', 'Salvador'];
    const entregas = [45, 32, 28, 25, 20];
    const sucesso = [95, 88, 92, 85, 90];

    return {
      labels,
      datasets: [
        {
          label: 'Entregas',
          data: entregas,
          backgroundColor: '#36A2EB',
        },
        {
          label: 'Taxa de Sucesso (%)',
          data: sucesso,
          backgroundColor: '#4BC0C0',
        },
      ],
    };
  });

  // Métodos
  atualizarEstatisticas(): void {
    this.entregaService.getEstatisticas().subscribe();
  }

  atualizarGraficoStatus(): void {
    // Implementar atualização do gráfico
    console.log('Atualizar gráfico de status:', this.tipoGraficoStatus);
  }

  atualizarGraficoTendencia(): void {
    // Implementar atualização do gráfico de tendência
    console.log('Atualizar gráfico de tendência:', this.periodoTendencia);
  }

  exportarRelatorio(): void {
    this.messageService.add({
      severity: 'info',
      summary: 'Exportar',
      detail: 'Funcionalidade de exportação será implementada',
    });
  }

  getStatusClass(status: string): string {
    return status.toLowerCase().replace(' ', '-');
  }

  calcularValorPorStatus(status: string): number {
    const entregas = this.entregaService.entregas();
    return entregas.filter(e => e.status === status).reduce((sum, e) => sum + (e.valorTotal || 0), 0);
  }

  calcularValorMedioPorStatus(status: string): number {
    const entregas = this.entregaService.entregas().filter(e => e.status === status);
    if (entregas.length === 0) return 0;

    const valorTotal = entregas.reduce((sum, e) => sum + (e.valorTotal || 0), 0);
    return valorTotal / entregas.length;
  }

  calcularTaxaSucesso(): number {
    const stats = this.estatisticas();
    if (!stats || stats.total === 0) return 0;

    return (stats.entregues / stats.total) * 100;
  }

  calcularEntregasPorDia(): number {
    const stats = this.estatisticas();
    if (!stats) return 0;

    // Assumindo período de 30 dias
    return stats.total / 30;
  }
}
