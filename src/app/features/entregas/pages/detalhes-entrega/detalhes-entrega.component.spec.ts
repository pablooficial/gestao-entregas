import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { ConfirmationService, MessageService } from 'primeng/api';
import { of } from 'rxjs';
import { EntregaService } from '../../services/entrega.service';
import { DetalhesEntregaComponent } from './detalhes-entrega.component';

describe('DetalhesEntregaComponent', () => {
  let component: DetalhesEntregaComponent;
  let fixture: ComponentFixture<DetalhesEntregaComponent>;
  let entregaService: jasmine.SpyObj<EntregaService>;
  let messageService: jasmine.SpyObj<MessageService>;
  let confirmationService: jasmine.SpyObj<ConfirmationService>;
  let router: jasmine.SpyObj<Router>;
  let activatedRoute: jasmine.SpyObj<ActivatedRoute>;

  const mockEntrega = {
    id: 1,
    codigoRastreamento: 'TRK123456',
    status: 'Em Rota',
    prioridade: 'Normal',
    valorTotal: 150.0,
    dataEnvio: new Date('2024-01-15'),
    dataEstimadaEntrega: new Date('2024-01-20'),
    cliente: {
      nome: 'João Silva',
      email: 'joao@email.com',
      telefone: '(11) 99999-9999',
    },
    endereco: {
      logradouro: 'Rua Teste',
      numero: '123',
      bairro: 'Centro',
      cidade: 'São Paulo',
      estado: 'SP',
      cep: '01234-567',
    },
    produto: {
      nome: 'Produto Teste',
      valor: 100.0,
    },
    historico: [],
  };

  beforeEach(async () => {
    const entregaServiceSpy = jasmine.createSpyObj('EntregaService', ['getEntregaPorId', 'atualizarStatusEntrega']);
    const messageServiceSpy = jasmine.createSpyObj('MessageService', ['add']);
    const confirmationServiceSpy = jasmine.createSpyObj('ConfirmationService', ['confirm']);
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);
    const activatedRouteSpy = jasmine.createSpyObj('ActivatedRoute', [], {
      snapshot: {
        paramMap: {
          get: jasmine.createSpy('get').and.returnValue('1'),
        },
      },
    });

    await TestBed.configureTestingModule({
      imports: [DetalhesEntregaComponent, RouterTestingModule, FormsModule],
      providers: [
        { provide: EntregaService, useValue: entregaServiceSpy },
        { provide: MessageService, useValue: messageServiceSpy },
        { provide: ConfirmationService, useValue: confirmationServiceSpy },
        { provide: Router, useValue: routerSpy },
        { provide: ActivatedRoute, useValue: activatedRouteSpy },
      ],
    }).compileComponents();

    entregaService = TestBed.inject(EntregaService) as jasmine.SpyObj<EntregaService>;
    messageService = TestBed.inject(MessageService) as jasmine.SpyObj<MessageService>;
    confirmationService = TestBed.inject(ConfirmationService) as jasmine.SpyObj<ConfirmationService>;
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    activatedRoute = TestBed.inject(ActivatedRoute) as jasmine.SpyObj<ActivatedRoute>;
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DetalhesEntregaComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with default values', () => {
    expect(component.novoStatus).toBeNull();
    expect(component.observacaoStatus).toBe('');
    expect(component.statusOptions).toBeDefined();
    expect(component.statusOptions.length).toBeGreaterThan(0);
  });

  it('should load entrega on ngOnInit', () => {
    entregaService.getEntregaPorId.and.returnValue(of(mockEntrega as any));

    component.ngOnInit();

    expect(entregaService.getEntregaPorId).toHaveBeenCalledWith(1);
    expect(component.entrega()).toEqual(mockEntrega);
    expect(component.loading()).toBeFalse();
  });

  it('should handle error when loading entrega', () => {
    entregaService.getEntregaPorId.and.returnValue(of(null));

    component.ngOnInit();

    expect(messageService.add).toHaveBeenCalledWith({
      severity: 'error',
      summary: 'Erro',
      detail: 'Entrega não encontrada',
    });
    expect(router.navigate).toHaveBeenCalledWith(['/entregas']);
  });

  it('should update status successfully', () => {
    component.entrega.set(mockEntrega as any);
    component.novoStatus = 'Entregue';
    component.observacaoStatus = 'Entrega realizada';

    entregaService.atualizarStatusEntrega.and.returnValue(of(mockEntrega as any));

    component.atualizarStatus();

    expect(entregaService.atualizarStatusEntrega).toHaveBeenCalledWith({
      id: 1,
      novoStatus: 'Entregue',
      observacao: 'Entrega realizada',
    });
    expect(messageService.add).toHaveBeenCalledWith({
      severity: 'success',
      summary: 'Sucesso',
      detail: 'Status atualizado para Entregue',
    });
    expect(component.novoStatus).toBeNull();
    expect(component.observacaoStatus).toBe('');
  });

  it('should not update status when novoStatus is null', () => {
    component.novoStatus = null;

    component.atualizarStatus();

    expect(entregaService.atualizarStatusEntrega).not.toHaveBeenCalled();
  });

  it('should return correct status severity', () => {
    expect(component.getStatusSeverity('Entregue')).toBe('success');
    expect(component.getStatusSeverity('Em Rota')).toBe('success');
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

  it('should show info message for print label', () => {
    component.imprimirEtiqueta();

    expect(messageService.add).toHaveBeenCalledWith({
      severity: 'info',
      summary: 'Impressão',
      detail: 'Funcionalidade de impressão será implementada',
    });
  });

  it('should show info message for send email', () => {
    component.enviarEmail();

    expect(messageService.add).toHaveBeenCalledWith({
      severity: 'info',
      summary: 'E-mail',
      detail: 'Funcionalidade de e-mail será implementada',
    });
  });

  it('should confirm cancellation', () => {
    component.entrega.set(mockEntrega as any);

    component.confirmarCancelamento();

    expect(confirmationService.confirm).toHaveBeenCalledWith({
      message: 'Tem certeza que deseja cancelar a entrega #1?',
      header: 'Confirmar Cancelamento',
      icon: 'pi pi-exclamation-triangle',
      accept: jasmine.any(Function),
    });
  });

  it('should cancel entrega successfully', () => {
    component.entrega.set(mockEntrega as any);
    entregaService.atualizarStatusEntrega.and.returnValue(of(mockEntrega as any));

    component.cancelarEntrega();

    expect(entregaService.atualizarStatusEntrega).toHaveBeenCalledWith({
      id: 1,
      novoStatus: 'Cancelada',
      observacao: 'Entrega cancelada pelo usuário',
    });
    expect(messageService.add).toHaveBeenCalledWith({
      severity: 'success',
      summary: 'Sucesso',
      detail: 'Entrega cancelada com sucesso',
    });
  });

  it('should have readonly signals', () => {
    expect(component.loading).toBeDefined();
    expect(component.entrega).toBeDefined();
  });
});







