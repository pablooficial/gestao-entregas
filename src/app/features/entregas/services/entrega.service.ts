import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, of, delay, map, catchError, tap, switchMap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { 
  Entrega, 
  NovaEntrega, 
  FiltroEntrega, 
  EstatisticasEntregas, 
  PaginacaoEntregas,
  AtualizacaoStatusEntrega,
  StatusEntrega
} from '../models/entrega.model';

@Injectable({
  providedIn: 'root'
})
export class EntregaService {
  private readonly http = inject(HttpClient);
  
  // Signals para estado reativo
  private readonly _entregas = signal<Entrega[]>([]);
  private readonly _loading = signal<boolean>(false);
  private readonly _error = signal<string | null>(null);
  private readonly _filtros = signal<FiltroEntrega>({});
  private readonly _estatisticas = signal<EstatisticasEntregas | null>(null);

  // Computed values
  readonly entregas = this._entregas.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();
  readonly filtros = this._filtros.asReadonly();
  readonly estatisticas = this._estatisticas.asReadonly();

  // Computed para entregas filtradas
  readonly entregasFiltradas = computed(() => {
    const entregas = this._entregas();
    const filtros = this._filtros();
    
    return this.aplicarFiltros(entregas, filtros);
  });

  // Computed para estatísticas em tempo real
  readonly estatisticasEmTempoReal = computed(() => {
    const entregas = this._entregas();
    return this.calcularEstatisticas(entregas);
  });

  // BehaviorSubject para compatibilidade com código existente
  private entregasSubject = new BehaviorSubject<Entrega[]>([]);

  constructor() {
    // Carregar dados iniciais
    this.carregarEntregasIniciais();
  }

  // ===== MÉTODOS PÚBLICOS =====

  /**
   * Buscar todas as entregas
   */
  getEntregas(): Observable<Entrega[]> {
    this._loading.set(true);
    this._error.set(null);

    return this.simulateApiDelay(this.getDadosMock()).pipe(
      tap(entregas => {
        this._entregas.set(entregas);
        this.entregasSubject.next(entregas);
        this._loading.set(false);
      }),
      catchError(error => {
        this._error.set('Erro ao carregar entregas');
        this._loading.set(false);
        throw error;
      })
    );
  }

  /**
   * Buscar entregas com filtros
   */
  getEntregasComFiltro(filtro: FiltroEntrega): Observable<Entrega[]> {
    this._filtros.set(filtro);
    this._loading.set(true);
    this._error.set(null);

    return this.simulateApiDelay(this.getDadosMock()).pipe(
      map(entregas => this.aplicarFiltros(entregas, filtro)),
      tap(entregas => {
        this._loading.set(false);
      }),
      catchError(error => {
        this._error.set('Erro ao aplicar filtros');
        this._loading.set(false);
        throw error;
      })
    );
  }

  /**
   * Buscar entrega por ID
   */
  getEntregaPorId(id: number): Observable<Entrega | undefined> {
    this._loading.set(true);
    
    return this.simulateApiDelay(this.getDadosMock()).pipe(
      map(entregas => entregas.find(e => e.id === id)),
      tap(() => this._loading.set(false)),
      catchError(error => {
        this._loading.set(false);
        throw error;
      })
    );
  }

  /**
   * Criar nova entrega
   */
  criarEntrega(novaEntrega: NovaEntrega): Observable<Entrega> {
    this._loading.set(true);
    this._error.set(null);

    const entrega: Entrega = this.criarEntregaCompleta(novaEntrega);

    return this.simulateApiDelay(entrega).pipe(
      tap(entrega => {
        const entregasAtuais = this._entregas();
        this._entregas.set([entrega, ...entregasAtuais]);
        this.entregasSubject.next([entrega, ...entregasAtuais]);
        this._loading.set(false);
        this.atualizarEstatisticas();
      }),
      catchError(error => {
        this._error.set('Erro ao criar entrega');
        this._loading.set(false);
        throw error;
      })
    );
  }

  /**
   * Atualizar status da entrega
   */
  atualizarStatusEntrega(atualizacao: AtualizacaoStatusEntrega): Observable<Entrega | null> {
    this._loading.set(true);
    this._error.set(null);

    return this.simulateApiDelay(null).pipe(
      map(() => {
        const entregas = this._entregas();
        const index = entregas.findIndex(e => e.id === atualizacao.id);
        
        if (index !== -1) {
          const entrega = { ...entregas[index] };
          entrega.status = atualizacao.novoStatus;
          
          if (atualizacao.novoStatus === 'Entregue') {
            entrega.dataRealEntrega = new Date().toISOString().split('T')[0];
          }
          
          entrega.historico.push({
            id: Date.now().toString(),
            data: new Date().toISOString().split('T')[0],
            status: `Status alterado para ${atualizacao.novoStatus}`,
            observacao: atualizacao.observacao,
            usuario: 'Sistema'
          });
          
          entrega.updatedAt = new Date().toISOString();
          
          const novasEntregas = [...entregas];
          novasEntregas[index] = entrega;
          
          this._entregas.set(novasEntregas);
          this.entregasSubject.next(novasEntregas);
          this.atualizarEstatisticas();
          
          return entrega;
        }
        
        return null;
      }),
      tap(() => this._loading.set(false)),
      catchError(error => {
        this._error.set('Erro ao atualizar status');
        this._loading.set(false);
        throw error;
      })
    );
  }

  /**
   * Obter estatísticas
   */
  getEstatisticas(): Observable<EstatisticasEntregas> {
    return this.simulateApiDelay(this.calcularEstatisticas(this._entregas()));
  }

  /**
   * Observable para mudanças nas entregas (compatibilidade)
   */
  getEntregasObservable(): Observable<Entrega[]> {
    return this.entregasSubject.asObservable();
  }

  /**
   * Limpar erro
   */
  limparErro(): void {
    this._error.set(null);
  }

  /**
   * Resetar filtros
   */
  resetarFiltros(): void {
    this._filtros.set({});
  }

  // ===== MÉTODOS PRIVADOS =====

  private carregarEntregasIniciais(): void {
    this.getEntregas().subscribe();
  }

  private aplicarFiltros(entregas: Entrega[], filtros: FiltroEntrega): Entrega[] {
    let entregasFiltradas = [...entregas];

    if (filtros.status && filtros.status !== 'Todos') {
      entregasFiltradas = entregasFiltradas.filter(e => e.status === filtros.status);
    }

    if (filtros.busca) {
      const busca = filtros.busca.toLowerCase();
      entregasFiltradas = entregasFiltradas.filter(e => 
        e.cliente.nome.toLowerCase().includes(busca) || 
        e.id.toString().includes(busca) ||
        e.codigoRastreamento.toLowerCase().includes(busca)
      );
    }

    if (filtros.prioridade) {
      entregasFiltradas = entregasFiltradas.filter(e => e.prioridade === filtros.prioridade);
    }

    if (filtros.cidade) {
      entregasFiltradas = entregasFiltradas.filter(e => 
        e.endereco.cidade.toLowerCase().includes(filtros.cidade!.toLowerCase())
      );
    }

    if (filtros.estado) {
      entregasFiltradas = entregasFiltradas.filter(e => 
        e.endereco.estado.toLowerCase().includes(filtros.estado!.toLowerCase())
      );
    }

    return entregasFiltradas;
  }

  private criarEntregaCompleta(novaEntrega: NovaEntrega): Entrega {
    const id = Math.floor(Math.random() * 900000) + 100000;
    const dataAtual = new Date().toISOString();
    const codigoRastreamento = this.gerarCodigoRastreamento();

    return {
      id,
      codigoRastreamento,
      cliente: novaEntrega.cliente,
      dataEnvio: dataAtual.split('T')[0],
      dataEstimadaEntrega: novaEntrega.dataEstimadaEntrega,
      status: 'Pendente',
      endereco: novaEntrega.endereco,
      produto: novaEntrega.produto,
      observacoes: novaEntrega.observacoes,
      historico: [
        {
          id: Date.now().toString(),
          data: dataAtual.split('T')[0],
          status: 'Pedido Criado',
          usuario: 'Sistema'
        }
      ],
      prioridade: novaEntrega.prioridade || 'Normal',
      valorFrete: novaEntrega.valorFrete || 0,
      valorTotal: (novaEntrega.produto.valor || 0) + (novaEntrega.valorFrete || 0),
      formaPagamento: novaEntrega.formaPagamento || 'Cartão',
      statusPagamento: 'Pendente',
      createdAt: dataAtual,
      updatedAt: dataAtual
    };
  }

  private gerarCodigoRastreamento(): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < 10; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  private calcularEstatisticas(entregas: Entrega[]): EstatisticasEntregas {
    const total = entregas.length;
    const pendentes = entregas.filter(e => e.status === 'Pendente').length;
    const emPreparacao = entregas.filter(e => e.status === 'Em Preparação').length;
    const coletadas = entregas.filter(e => e.status === 'Coletado').length;
    const emRota = entregas.filter(e => e.status === 'Em Rota').length;
    const entregues = entregas.filter(e => e.status === 'Entregue').length;
    const canceladas = entregas.filter(e => e.status === 'Cancelada').length;
    const devolvidas = entregas.filter(e => e.status === 'Devolvida').length;
    const extraviadas = entregas.filter(e => e.status === 'Extraviada').length;

    const valorTotal = entregas.reduce((sum, e) => sum + (e.valorTotal || 0), 0);
    const valorMedio = total > 0 ? valorTotal / total : 0;

    const entregasPorStatus = [
      { status: 'Pendente' as StatusEntrega, quantidade: pendentes, percentual: total > 0 ? (pendentes / total) * 100 : 0 },
      { status: 'Em Preparação' as StatusEntrega, quantidade: emPreparacao, percentual: total > 0 ? (emPreparacao / total) * 100 : 0 },
      { status: 'Coletado' as StatusEntrega, quantidade: coletadas, percentual: total > 0 ? (coletadas / total) * 100 : 0 },
      { status: 'Em Rota' as StatusEntrega, quantidade: emRota, percentual: total > 0 ? (emRota / total) * 100 : 0 },
      { status: 'Entregue' as StatusEntrega, quantidade: entregues, percentual: total > 0 ? (entregues / total) * 100 : 0 },
      { status: 'Cancelada' as StatusEntrega, quantidade: canceladas, percentual: total > 0 ? (canceladas / total) * 100 : 0 },
      { status: 'Devolvida' as StatusEntrega, quantidade: devolvidas, percentual: total > 0 ? (devolvidas / total) * 100 : 0 },
      { status: 'Extraviada' as StatusEntrega, quantidade: extraviadas, percentual: total > 0 ? (extraviadas / total) * 100 : 0 }
    ];

    return {
      total,
      pendentes,
      emPreparacao,
      coletadas,
      emRota,
      entregues,
      canceladas,
      devolvidas,
      extraviadas,
      valorTotal,
      valorMedio,
      tempoMedioEntrega: 0, // Implementar cálculo real
      entregasPorDia: [], // Implementar agrupamento por dia
      entregasPorStatus
    };
  }

  private atualizarEstatisticas(): void {
    this._estatisticas.set(this.calcularEstatisticas(this._entregas()));
  }

  private simulateApiDelay<T>(data: T): Observable<T> {
    return of(data).pipe(delay(500));
  }

  private getDadosMock(): Entrega[] {
    return [
      {
        id: 123878,
        codigoRastreamento: 'ENT123878SP',
        cliente: {
          nome: "Elisa Lanicia",
          email: "elisa@email.com",
          telefone: "(11) 99999-9999"
        },
        dataEnvio: "2025-08-10",
        dataEstimadaEntrega: "2025-08-14",
        status: "Pendente",
        endereco: {
          logradouro: "Rua das Acácias",
          numero: "1200",
          bairro: "Vila Madalena",
          cidade: "São Paulo",
          estado: "SP",
          cep: "01234-567"
        },
        produto: {
          nome: "Notebook Dell XPS",
          descricao: "Notebook Dell XPS 13 polegadas",
          peso: 1.2,
          valor: 4500
        },
        observacoes: "Entregar somente no período da tarde",
        historico: [
          { id: "1", data: "2025-08-10", status: "Pedido Criado", usuario: "Sistema" }
        ],
        prioridade: "Normal",
        valorFrete: 15.90,
        valorTotal: 4515.90,
        formaPagamento: "Cartão",
        statusPagamento: "Pago",
        createdAt: "2025-08-10T10:00:00Z",
        updatedAt: "2025-08-10T10:00:00Z"
      },
      {
        id: 123902,
        codigoRastreamento: 'ENT123902SP',
        cliente: {
          nome: "Sandra Santos",
          email: "sandra@email.com",
          telefone: "(11) 88888-8888"
        },
        dataEnvio: "2025-08-08",
        dataEstimadaEntrega: "2025-08-13",
        status: "Em Rota",
        endereco: {
          logradouro: "Av. Paulista",
          numero: "400",
          bairro: "Bela Vista",
          cidade: "São Paulo",
          estado: "SP",
          cep: "01310-000"
        },
        produto: {
          nome: "Smartphone Samsung S23",
          descricao: "Smartphone Samsung Galaxy S23 128GB",
          peso: 0.168,
          valor: 3200
        },
        observacoes: "",
        historico: [
          { id: "2", data: "2025-08-08", status: "Pedido Criado", usuario: "Sistema" },
          { id: "3", data: "2025-08-09", status: "Coletado", usuario: "Entregador" },
          { id: "4", data: "2025-08-13", status: "Saiu para entrega", usuario: "Entregador" }
        ],
        prioridade: "Normal",
        valorFrete: 12.90,
        valorTotal: 3212.90,
        formaPagamento: "PIX",
        statusPagamento: "Pago",
        entregador: {
          id: "ENT001",
          nome: "João Silva",
          telefone: "(11) 77777-7777",
          veiculo: "Moto Honda CG 150"
        },
        createdAt: "2025-08-08T14:30:00Z",
        updatedAt: "2025-08-13T08:00:00Z"
      }
    ];
  }
}

