import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';
import { EntregaService } from '../../services/entrega.service';
import { DashboardComponent } from './dashboard.component';

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;
  let entregaService: jasmine.SpyObj<EntregaService>;

  beforeEach(async () => {
    const entregaServiceSpy = jasmine.createSpyObj('EntregaService', [
      'getEntregas',
      'getEstatisticas',
      'getEntregasComFiltro',
      'resetarFiltros',
    ]);

    await TestBed.configureTestingModule({
      imports: [DashboardComponent, RouterTestingModule, FormsModule],
      providers: [{ provide: EntregaService, useValue: entregaServiceSpy }],
    }).compileComponents();

    entregaService = TestBed.inject(EntregaService) as jasmine.SpyObj<EntregaService>;
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with default filters', () => {
    expect(component.filtros()).toEqual({
      status: '',
      busca: '',
      prioridade: '',
      cidade: '',
    });
  });

  it('should have status options defined', () => {
    expect(component.statusOptions).toBeDefined();
    expect(component.statusOptions.length).toBeGreaterThan(0);
  });

  it('should have priority options defined', () => {
    expect(component.prioridadeOptions).toBeDefined();
    expect(component.prioridadeOptions.length).toBeGreaterThan(0);
  });

  it('should call service methods on ngOnInit', () => {
    spyOn(entregaService, 'getEntregas').and.returnValue({ subscribe: () => {} } as any);
    spyOn(entregaService, 'getEstatisticas').and.returnValue({ subscribe: () => {} } as any);

    component.ngOnInit();

    expect(entregaService.getEntregas).toHaveBeenCalled();
    expect(entregaService.getEstatisticas).toHaveBeenCalled();
  });

  it('should call aplicarFiltros method', () => {
    spyOn(entregaService, 'getEntregasComFiltro').and.returnValue({ subscribe: () => {} } as any);
    component.aplicarFiltros();
    expect(entregaService.getEntregasComFiltro).toHaveBeenCalled();
  });

  it('should call limparFiltros method', () => {
    spyOn(entregaService, 'resetarFiltros');
    spyOn(entregaService, 'getEntregas').and.returnValue({ subscribe: () => {} } as any);

    component.limparFiltros();

    expect(entregaService.resetarFiltros).toHaveBeenCalled();
    expect(entregaService.getEntregas).toHaveBeenCalled();
  });

  it('should return correct status severity', () => {
    expect(component.getStatusSeverity('Entregue')).toBe('success');
    expect(component.getStatusSeverity('Em Rota')).toBe('info');
    expect(component.getStatusSeverity('Pendente')).toBe('warning');
    expect(component.getStatusSeverity('Cancelada')).toBe('danger');
    expect(component.getStatusSeverity('Unknown')).toBe('secondary');
  });

  it('should return correct priority severity', () => {
    expect(component.getPrioridadeSeverity('Baixa')).toBe('success');
    expect(component.getPrioridadeSeverity('Normal')).toBe('info');
    expect(component.getPrioridadeSeverity('Alta')).toBe('warning');
    expect(component.getPrioridadeSeverity('Urgente')).toBe('danger');
    expect(component.getPrioridadeSeverity('Unknown')).toBe('secondary');
  });

  it('should detect late deliveries correctly', () => {
    const hoje = new Date();
    const ontem = new Date(hoje);
    ontem.setDate(hoje.getDate() - 1);

    const entregaAtrasada = {
      dataEstimadaEntrega: ontem,
      status: 'Em Rota',
    } as any;

    const entregaNoPrazo = {
      dataEstimadaEntrega: hoje,
      status: 'Em Rota',
    } as any;

    const entregaEntregue = {
      dataEstimadaEntrega: ontem,
      status: 'Entregue',
    } as any;

    expect(component.isEntregaAtrasada(entregaAtrasada)).toBeTruthy();
    expect(component.isEntregaAtrasada(entregaNoPrazo)).toBeFalsy();
    expect(component.isEntregaAtrasada(entregaEntregue)).toBeFalsy();
  });

  it('should have readonly signals', () => {
    expect(component.loading).toBeDefined();
    expect(component.entregasFiltradas).toBeDefined();
    expect(component.estatisticas).toBeDefined();
  });
});







