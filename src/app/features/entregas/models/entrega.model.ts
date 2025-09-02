export interface HistoricoEntrega {
  id: string;
  data: string;
  status: string;
  observacao?: string;
  usuario?: string;
}

export interface EnderecoEntrega {
  logradouro: string;
  numero: string;
  complemento?: string;
  bairro: string;
  cidade: string;
  estado: string;
  cep: string;
  coordenadas?: {
    latitude: number;
    longitude: number;
  };
}

export interface ProdutoEntrega {
  nome: string;
  descricao?: string;
  peso?: number;
  dimensoes?: {
    comprimento: number;
    largura: number;
    altura: number;
  };
  valor?: number;
  categoria?: string;
}

export type StatusEntrega =
  | "Pendente"
  | "Em Preparação"
  | "Coletado"
  | "Em Rota"
  | "Entregue"
  | "Cancelada"
  | "Devolvida"
  | "Extraviada";

export interface Entrega {
  id: number;
  codigoRastreamento: string;
  cliente: {
    nome: string;
    email: string;
    telefone: string;
    documento?: string;
  };
  dataEnvio: string;
  dataEstimadaEntrega: string;
  dataRealEntrega?: string;
  status: StatusEntrega;
  endereco: EnderecoEntrega;
  produto: ProdutoEntrega;
  observacoes?: string;
  historico: HistoricoEntrega[];
  prioridade: "Baixa" | "Normal" | "Alta" | "Urgente";
  valorFrete?: number;
  valorTotal?: number;
  formaPagamento?: "Cartão" | "Boleto" | "PIX" | "Dinheiro";
  statusPagamento: "Pendente" | "Pago" | "Cancelado";
  entregador?: {
    id: string;
    nome: string;
    telefone: string;
    veiculo?: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface NovaEntrega {
  cliente: {
    nome: string;
    email: string;
    telefone: string;
    documento?: string;
  };
  endereco: EnderecoEntrega;
  produto: ProdutoEntrega;
  observacoes?: string;
  prioridade?: "Baixa" | "Normal" | "Alta" | "Urgente";
  valorFrete?: number;
  formaPagamento?: "Cartão" | "Boleto" | "PIX" | "Dinheiro";
  dataEstimadaEntrega: string;
}

export interface FiltroEntrega {
  status?: StatusEntrega | "Todos" | "";
  busca?: string;
  dataInicio?: string;
  dataFim?: string;
  prioridade?: "Baixa" | "Normal" | "Alta" | "Urgente" | "";
  cidade?: string;
  estado?: string;
  entregador?: string;
}

export interface EstatisticasEntregas {
  total: number;
  pendentes: number;
  emPreparacao: number;
  coletadas: number;
  emRota: number;
  entregues: number;
  canceladas: number;
  devolvidas: number;
  extraviadas: number;
  valorTotal: number;
  valorMedio: number;
  tempoMedioEntrega: number;
  entregasPorDia: Array<{
    data: string;
    quantidade: number;
  }>;
  entregasPorStatus: Array<{
    status: StatusEntrega;
    quantidade: number;
    percentual: number;
  }>;
}

export interface PaginacaoEntregas {
  entregas: Entrega[];
  total: number;
  pagina: number;
  porPagina: number;
  totalPaginas: number;
}

export interface AtualizacaoStatusEntrega {
  id: number;
  novoStatus: StatusEntrega;
  observacao?: string;
  coordenadas?: {
    latitude: number;
    longitude: number;
  };
}
