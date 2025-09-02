import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';
import { ConfirmationService } from 'primeng/api';
import { EntregaService } from '../../services/entrega.service';
import { ListaEntregasComponent } from './lista-entregas.component';

describe('ListaEntregasComponent', () => {
  let component: ListaEntregasComponent;
  let fixture: ComponentFixture<ListaEntregasComponent>;
  let entregaService: jasmine.SpyObj<EntregaService>;
  let confirmationService: jasmine.SpyObj<ConfirmationService>;

  beforeEach(async () => {
    const entregaServiceSpy = jasmine.createSpyObj('EntregaService', [
      'getEntregas',
      'getEntregasComFiltro',
      'resetarFiltros',
    ]);
    const confirmationServiceSpy = jasmine.createSpyObj('ConfirmationService', ['confirm']);

    await TestBed.configureTestingModule({
      imports: [ListaEntregasComponent, RouterTestingModule, FormsModule],
      providers: [
        { provide: EntregaService, useValue: entregaServiceSpy },
        { provide: ConfirmationService, useValue: confirmationServiceSpy },
      ],
    }).compileComponents();

    entregaService = TestBed.inject(EntregaService) as jasmine.SpyObj<EntregaService>;
    confirmationService = TestBed.inject(ConfirmationService) as jasmine.SpyObj<ConfirmationService>;
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListaEntregasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have status options defined', () => {
    expect(component.statusOptions).toBeDefined();
    expect(component.statusOptions.length).toBeGreaterThan(0);
  });

  it('should have priority options defined', () => {
    expect(component.prioridadeOptions).toBeDefined();
    expect(component.prioridadeOptions.length).toBeGreaterThan(0);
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

  it('should call recarregarEntregas method', () => {
    spyOn(entregaService, 'getEntregas').and.returnValue({ subscribe: () => {} } as any);
    component.recarregarEntregas();
    expect(entregaService.getEntregas).toHaveBeenCalled();
  });

  it('should return correct status severity', () => {
    expect(component.getStatusSeverity('Pendente')).toBe('warning');
    expect(component.getStatusSeverity('Em Rota')).toBe('success');
    expect(component.getStatusSeverity('Entregue')).toBe('success');
    expect(component.getStatusSeverity('Cancelada')).toBe('danger');
  });

  it('should return correct priority severity', () => {
    expect(component.getPrioridadeSeverity('Baixa')).toBe('success');
    expect(component.getPrioridadeSeverity('Normal')).toBe('info');
    expect(component.getPrioridadeSeverity('Alta')).toBe('warning');
    expect(component.getPrioridadeSeverity('Urgente')).toBe('danger');
  });
});







