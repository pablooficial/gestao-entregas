import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { MessageService } from 'primeng/api';
import { EntregaService } from '../../services/entrega.service';
import { EntregasEmRotaComponent } from './entregas-em-rota.component';

describe('EntregasEmRotaComponent', () => {
  let component: EntregasEmRotaComponent;
  let fixture: ComponentFixture<EntregasEmRotaComponent>;
  let entregaService: jasmine.SpyObj<EntregaService>;
  let messageService: jasmine.SpyObj<MessageService>;

  const mockEntregas = [
    {
      id: 1,
      status: 'Em Rota',
      cliente: { nome: 'João Silva', telefone: '(11) 99999-9999' },
      endereco: { logradouro: 'Rua A', numero: '123', cidade: 'São Paulo', estado: 'SP' },
      produto: { nome: 'Produto 1' },
      valorTotal: 100.0,
      dataEstimadaEntrega: new Date('2024-01-20'),
      entregador: { id: 1, nome: 'Entregador 1', veiculo: 'Moto' },
    },
    {
      id: 2,
      status: 'Em Rota',
      cliente: { nome: 'Maria Santos', telefone: '(11) 88888-8888' },
      endereco: { logradouro: 'Rua B', numero: '456', cidade: 'São Paulo', estado: 'SP' },
      produto: { nome: 'Produto 2' },
      valorTotal: 150.0,
      dataEstimadaEntrega: new Date('2024-01-20'),
      entregador: { id: 2, nome: 'Entregador 2', veiculo: 'Carro' },
    },
  ];

  beforeEach(async () => {
    const entregaServiceSpy = jasmine.createSpyObj('EntregaService', ['getEntregas'], {
      loading: { signal: () => false },
      entregas: { signal: () => mockEntregas },
    });
    const messageServiceSpy = jasmine.createSpyObj('MessageService', ['add']);

    await TestBed.configureTestingModule({
      imports: [EntregasEmRotaComponent, RouterTestingModule],
      providers: [
        { provide: EntregaService, useValue: entregaServiceSpy },
        { provide: MessageService, useValue: messageServiceSpy },
      ],
    }).compileComponents();

    entregaService = TestBed.inject(EntregaService) as jasmine.SpyObj<EntregaService>;
    messageService = TestBed.inject(MessageService) as jasmine.SpyObj<MessageService>;
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EntregasEmRotaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should filter deliveries in route', () => {
    const entregasEmRota = component.entregasEmRota();
    expect(entregasEmRota.length).toBe(2);
    expect(entregasEmRota.every(e => e.status === 'Em Rota')).toBeTruthy();
  });

  it('should calculate route statistics correctly', () => {
    const estatisticas = component.estatisticasEmRota();

    expect(estatisticas.totalEmRota).toBe(2);
    expect(estatisticas.entregadoresAtivos).toBe(2);
    expect(estatisticas.tempoMedioEntrega).toBe(2.5);
  });

  it('should call service to reload deliveries', () => {
    entregaService.getEntregas.and.returnValue({ subscribe: () => {} } as any);

    component.recarregarEntregas();

    expect(entregaService.getEntregas).toHaveBeenCalled();
  });

  it('should show info message when calling client', () => {
    const entrega = mockEntregas[0];

    component.ligarCliente(entrega);

    expect(messageService.add).toHaveBeenCalledWith({
      severity: 'info',
      summary: 'Ligação',
      detail: `Ligando para ${entrega.cliente.nome}`,
    });
  });

  it('should show info message when viewing on map', () => {
    const entrega = mockEntregas[0];

    component.verNoMapa(entrega);

    expect(messageService.add).toHaveBeenCalledWith({
      severity: 'info',
      summary: 'Mapa',
      detail: 'Funcionalidade de mapa será implementada',
    });
  });

  it('should have readonly signals', () => {
    expect(component.loading).toBeDefined();
    expect(component.entregasEmRota).toBeDefined();
    expect(component.estatisticasEmRota).toBeDefined();
  });

  it('should handle empty deliveries list', () => {
    // Mock empty deliveries
    spyOnProperty(entregaService, 'entregas').and.returnValue({ signal: () => [] });

    const entregasEmRota = component.entregasEmRota();
    expect(entregasEmRota.length).toBe(0);
  });

  it('should calculate unique active deliverers', () => {
    const estatisticas = component.estatisticasEmRota();
    expect(estatisticas.entregadoresAtivos).toBe(2); // 2 unique deliverers
  });

  it('should handle deliveries without deliverer', () => {
    const entregasSemEntregador = [
      {
        id: 1,
        status: 'Em Rota',
        cliente: { nome: 'João Silva', telefone: '(11) 99999-9999' },
        endereco: { logradouro: 'Rua A', numero: '123', cidade: 'São Paulo', estado: 'SP' },
        produto: { nome: 'Produto 1' },
        valorTotal: 100.0,
        dataEstimadaEntrega: new Date('2024-01-20'),
        entregador: null,
      },
    ];

    spyOnProperty(entregaService, 'entregas').and.returnValue({ signal: () => entregasSemEntregador });

    const estatisticas = component.estatisticasEmRota();
    expect(estatisticas.entregadoresAtivos).toBe(0);
  });
});







