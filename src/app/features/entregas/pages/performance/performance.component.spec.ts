import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { EntregaService } from '../../services/entrega.service';
import { PerformanceComponent } from './performance.component';

describe('PerformanceComponent', () => {
  let component: PerformanceComponent;
  let fixture: ComponentFixture<PerformanceComponent>;
  let entregaService: jasmine.SpyObj<EntregaService>;
  let messageService: jasmine.SpyObj<MessageService>;

  const mockEntregas = [
    { id: 1, status: 'Entregue', valorTotal: 100 },
    { id: 2, status: 'Entregue', valorTotal: 200 },
    { id: 3, status: 'Pendente', valorTotal: 150 },
    { id: 4, status: 'Entregue', valorTotal: 300 },
  ];

  beforeEach(async () => {
    const entregaServiceSpy = jasmine.createSpyObj('EntregaService', [], {
      loading: { signal: () => false },
      entregas: { signal: () => mockEntregas },
    });
    const messageServiceSpy = jasmine.createSpyObj('MessageService', ['add']);

    await TestBed.configureTestingModule({
      imports: [PerformanceComponent, FormsModule],
      providers: [
        { provide: EntregaService, useValue: entregaServiceSpy },
        { provide: MessageService, useValue: messageServiceSpy },
      ],
    }).compileComponents();

    entregaService = TestBed.inject(EntregaService) as jasmine.SpyObj<EntregaService>;
    messageService = TestBed.inject(MessageService) as jasmine.SpyObj<MessageService>;
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PerformanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with default values', () => {
    expect(component.periodoSelecionado).toBe('30dias');
    expect(component.tipoEficiencia).toBe('geral');
    expect(component.criterioRanking).toBe('eficiencia');
  });

  it('should have period options defined', () => {
    expect(component.periodoOptions).toBeDefined();
    expect(component.periodoOptions.length).toBeGreaterThan(0);
  });

  it('should have efficiency type options defined', () => {
    expect(component.tipoEficienciaOptions).toBeDefined();
    expect(component.tipoEficienciaOptions.length).toBeGreaterThan(0);
  });

  it('should have ranking criteria options defined', () => {
    expect(component.criterioRankingOptions).toBeDefined();
    expect(component.criterioRankingOptions.length).toBeGreaterThan(0);
  });

  it('should calculate performance metrics correctly', () => {
    const metricas = component.metricasPerformance();

    expect(metricas.eficienciaGeral).toBe(75); // 3 delivered out of 4 total = 75%
    expect(metricas.entregasNoPrazo).toBe(3); // 85% of 3 delivered = 3
    expect(metricas.entregasAtrasadas).toBe(1); // 15% of 3 delivered = 1
  });

  it('should have chart data computed values', () => {
    expect(component.dadosGraficoEficiencia).toBeDefined();
    expect(component.dadosGraficoTempo).toBeDefined();
    expect(component.dadosGraficoRegiao).toBeDefined();
  });

  it('should have chart options defined', () => {
    expect(component.opcoesGraficoEficiencia).toBeDefined();
    expect(component.opcoesGraficoTempo).toBeDefined();
    expect(component.opcoesGraficoRegiao).toBeDefined();
  });

  it('should have ranking data', () => {
    const ranking = component.rankingEntregadores();
    expect(ranking.length).toBe(5);
    expect(ranking[0].nome).toBe('João Silva');
    expect(ranking[0].eficiencia).toBe(95);
  });

  it('should show success message when generating report', () => {
    component.gerarRelatorio();

    expect(messageService.add).toHaveBeenCalledWith({
      severity: 'success',
      summary: 'Relatório',
      detail: 'Relatório de performance gerado com sucesso!',
    });
  });

  it('should return correct number of filled stars', () => {
    const filledStars = component.getStars(4.2);
    expect(filledStars.length).toBe(4); // Math.floor(4.2) = 4
  });

  it('should return correct number of empty stars', () => {
    const emptyStars = component.getEmptyStars(4.2);
    expect(emptyStars.length).toBe(1); // 5 - Math.floor(4.2) = 1
  });

  it('should return correct position class', () => {
    expect(component.getPositionClass(1)).toBe('primeiro');
    expect(component.getPositionClass(2)).toBe('segundo');
    expect(component.getPositionClass(3)).toBe('terceiro');
    expect(component.getPositionClass(4)).toBe('outros');
  });

  it('should calculate percentage on time correctly', () => {
    const percentual = component.calcularPercentualNoPrazo();
    expect(percentual).toBe(75); // 3 on time out of 4 total = 75%
  });

  it('should calculate percentage delayed correctly', () => {
    const percentual = component.calcularPercentualAtrasadas();
    expect(percentual).toBe(25); // 1 delayed out of 4 total = 25%
  });

  it('should handle zero total deliveries for percentage calculation', () => {
    spyOnProperty(entregaService, 'entregas').and.returnValue({ signal: () => [] });

    const percentualNoPrazo = component.calcularPercentualNoPrazo();
    const percentualAtrasadas = component.calcularPercentualAtrasadas();

    expect(percentualNoPrazo).toBe(0);
    expect(percentualAtrasadas).toBe(0);
  });

  it('should log when updating metrics', () => {
    spyOn(console, 'log');
    component.atualizarMetricas();
    expect(console.log).toHaveBeenCalledWith('Atualizar métricas:', '30dias');
  });

  it('should log when updating efficiency chart', () => {
    spyOn(console, 'log');
    component.atualizarGraficoEficiencia();
    expect(console.log).toHaveBeenCalledWith('Atualizar gráfico de eficiência:', 'geral');
  });

  it('should log when updating ranking', () => {
    spyOn(console, 'log');
    component.atualizarRanking();
    expect(console.log).toHaveBeenCalledWith('Atualizar ranking:', 'eficiencia');
  });

  it('should have readonly signals', () => {
    expect(component.loading).toBeDefined();
    expect(component.metricasPerformance).toBeDefined();
    expect(component.dadosGraficoEficiencia).toBeDefined();
    expect(component.dadosGraficoTempo).toBeDefined();
    expect(component.dadosGraficoRegiao).toBeDefined();
    expect(component.rankingEntregadores).toBeDefined();
  });
});







