import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { EntregaService } from '../../services/entrega.service';
import { EstatisticasComponent } from './estatisticas.component';

describe('EstatisticasComponent', () => {
  let component: EstatisticasComponent;
  let fixture: ComponentFixture<EstatisticasComponent>;
  let entregaService: jasmine.SpyObj<EntregaService>;
  let messageService: jasmine.SpyObj<MessageService>;

  const mockEstatisticas = {
    total: 100,
    entregues: 80,
    pendentes: 15,
    valorTotal: 15000.0,
    valorMedio: 150.0,
    tempoMedioEntrega: 2.5,
    entregasPorStatus: [
      { status: 'Entregue', quantidade: 80, percentual: 80 },
      { status: 'Pendente', quantidade: 15, percentual: 15 },
      { status: 'Em Rota', quantidade: 5, percentual: 5 },
    ],
  };

  const mockEntregas = [
    { id: 1, status: 'Entregue', valorTotal: 100 },
    { id: 2, status: 'Entregue', valorTotal: 200 },
    { id: 3, status: 'Pendente', valorTotal: 150 },
  ];

  beforeEach(async () => {
    const entregaServiceSpy = jasmine.createSpyObj('EntregaService', ['getEstatisticas'], {
      loading: { signal: () => false },
      estatisticas: { signal: () => mockEstatisticas },
      entregas: { signal: () => mockEntregas },
    });
    const messageServiceSpy = jasmine.createSpyObj('MessageService', ['add']);

    await TestBed.configureTestingModule({
      imports: [EstatisticasComponent, FormsModule],
      providers: [
        { provide: EntregaService, useValue: entregaServiceSpy },
        { provide: MessageService, useValue: messageServiceSpy },
      ],
    }).compileComponents();

    entregaService = TestBed.inject(EntregaService) as jasmine.SpyObj<EntregaService>;
    messageService = TestBed.inject(MessageService) as jasmine.SpyObj<MessageService>;
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EstatisticasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with default values', () => {
    expect(component.periodoSelecionado).toBe('30dias');
    expect(component.tipoGraficoStatus).toBe('pie');
    expect(component.periodoTendencia).toBe('7dias');
  });

  it('should have period options defined', () => {
    expect(component.periodoOptions).toBeDefined();
    expect(component.periodoOptions.length).toBeGreaterThan(0);
  });

  it('should have chart type options defined', () => {
    expect(component.tipoGraficoOptions).toBeDefined();
    expect(component.tipoGraficoOptions.length).toBeGreaterThan(0);
  });

  it('should call service to update statistics', () => {
    entregaService.getEstatisticas.and.returnValue({ subscribe: () => {} } as any);

    component.atualizarEstatisticas();

    expect(entregaService.getEstatisticas).toHaveBeenCalled();
  });

  it('should show info message when exporting report', () => {
    component.exportarRelatorio();

    expect(messageService.add).toHaveBeenCalledWith({
      severity: 'info',
      summary: 'Exportar',
      detail: 'Funcionalidade de exportação será implementada',
    });
  });

  it('should return correct status class', () => {
    expect(component.getStatusClass('Pendente')).toBe('pendente');
    expect(component.getStatusClass('Em Preparação')).toBe('em-preparacao');
    expect(component.getStatusClass('Entregue')).toBe('entregue');
  });

  it('should calculate value by status correctly', () => {
    const valorPendente = component.calcularValorPorStatus('Pendente');
    expect(valorPendente).toBe(150); // Only one pending delivery with value 150
  });

  it('should calculate average value by status correctly', () => {
    const valorMedioEntregue = component.calcularValorMedioPorStatus('Entregue');
    expect(valorMedioEntregue).toBe(150); // (100 + 200) / 2 = 150
  });

  it('should calculate success rate correctly', () => {
    const taxaSucesso = component.calcularTaxaSucesso();
    expect(taxaSucesso).toBe(80); // 80 delivered out of 100 total = 80%
  });

  it('should calculate deliveries per day correctly', () => {
    const entregasPorDia = component.calcularEntregasPorDia();
    expect(entregasPorDia).toBe(3.33); // 100 total / 30 days ≈ 3.33
  });

  it('should have chart data computed values', () => {
    expect(component.dadosGraficoStatus).toBeDefined();
    expect(component.dadosGraficoTendencia).toBeDefined();
    expect(component.dadosGraficoRegiao).toBeDefined();
  });

  it('should have chart options defined', () => {
    expect(component.opcoesGraficoStatus).toBeDefined();
    expect(component.opcoesGraficoTendencia).toBeDefined();
    expect(component.opcoesGraficoRegiao).toBeDefined();
  });

  it('should handle empty statistics', () => {
    spyOnProperty(entregaService, 'estatisticas').and.returnValue({ signal: () => null });

    const taxaSucesso = component.calcularTaxaSucesso();
    expect(taxaSucesso).toBe(0);
  });

  it('should handle zero total deliveries', () => {
    const estatisticasZero = { ...mockEstatisticas, total: 0 };
    spyOnProperty(entregaService, 'estatisticas').and.returnValue({ signal: () => estatisticasZero });

    const taxaSucesso = component.calcularTaxaSucesso();
    expect(taxaSucesso).toBe(0);
  });

  it('should handle empty deliveries list for average calculation', () => {
    const valorMedio = component.calcularValorMedioPorStatus('Inexistente');
    expect(valorMedio).toBe(0);
  });

  it('should have readonly signals', () => {
    expect(component.loading).toBeDefined();
    expect(component.estatisticas).toBeDefined();
  });
});







