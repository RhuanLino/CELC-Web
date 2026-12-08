/** Tipos do PDV (caixa, vendas e débitos a prazo), no formato devolvido pela API. */

export type FormaPagamento = "DINHEIRO" | "PIX" | "DEBITO" | "CREDITO" | "A_PRAZO";
export type FormaRecebimento = Exclude<FormaPagamento, "A_PRAZO">;
export type StatusCaixa = "ABERTO" | "FECHADO";
export type StatusVenda = "FINALIZADA" | "CANCELADA";
export type TipoMovimentoCaixa = "SANGRIA" | "SUPRIMENTO";
export type StatusDebito = "PENDENTE" | "PARCIAL" | "PAGO";

export const formasPagamento: FormaPagamento[] = ["DINHEIRO", "PIX", "DEBITO", "CREDITO", "A_PRAZO"];
export const formasRecebimento: FormaRecebimento[] = ["DINHEIRO", "PIX", "DEBITO", "CREDITO"];

export const formaPagamentoLabels: Record<FormaPagamento, string> = {
  DINHEIRO: "Dinheiro",
  PIX: "PIX",
  DEBITO: "Débito",
  CREDITO: "Crédito",
  A_PRAZO: "A prazo",
};
export const statusCaixaLabels: Record<StatusCaixa, string> = { ABERTO: "Aberto", FECHADO: "Fechado" };
export const statusVendaLabels: Record<StatusVenda, string> = { FINALIZADA: "Finalizada", CANCELADA: "Cancelada" };
export const tipoMovimentoLabels: Record<TipoMovimentoCaixa, string> = { SANGRIA: "Sangria", SUPRIMENTO: "Suprimento" };
export const statusDebitoLabels: Record<StatusDebito, string> = { PENDENTE: "Pendente", PARCIAL: "Parcial", PAGO: "Pago" };

export interface MovimentoCaixa {
  id: number;
  tipo: TipoMovimentoCaixa;
  valor: number;
  motivo: string | null;
  usuarioId: number;
  usuarioNome: string;
  criadoEm: string;
}

export interface PagamentoDebito {
  id: number;
  debitoId: number;
  caixaId: number;
  operadorId: number;
  operadorNome: string;
  formaPagamento: FormaRecebimento;
  valor: number;
  observacao: string | null;
  criadoEm: string;
}

export interface ResumoCaixa {
  quantidadeVendas: number;
  quantidadeCanceladas: number;
  totalVendido: number;
  /** Só vendas. */
  totalPorFormaPagamento: Partial<Record<FormaPagamento, number>>;
  trocoTotal: number;
  totalRecebimentosDebitos: number;
  /** Só quitação de fiado. */
  recebimentosPorFormaPagamento: Partial<Record<FormaPagamento, number>>;
  totalSuprimentos: number;
  totalSangrias: number;
  /** Abertura + vendas em dinheiro − troco + fiado recebido em dinheiro + suprimentos − sangrias. */
  dinheiroEsperado: number;
  movimentos: MovimentoCaixa[];
  recebimentosDebitos: PagamentoDebito[];
}

export interface Caixa {
  id: number;
  operadorId: number;
  operadorNome: string;
  status: StatusCaixa;
  valorAbertura: number;
  abertoEm: string;
  fechadoEm: string | null;
  valorEsperado: number | null;
  valorContado: number | null;
  diferenca: number | null;
  observacao: string | null;
  resumo: ResumoCaixa | null;
}

export interface AbrirCaixaInput { valorAbertura: number; observacao?: string }
export interface MovimentoCaixaInput { tipo: TipoMovimentoCaixa; valor: number; motivo?: string }
export interface FecharCaixaInput { valorContado: number; observacao?: string }

export interface ItemVenda {
  id: number;
  produtoId: number;
  produtoNome: string;
  quantidade: number;
  precoUnitario: number;
  subtotal: number;
}

export interface PagamentoVenda { id: number; formaPagamento: FormaPagamento; valor: number }

export interface Venda {
  id: number;
  caixaId: number;
  operadorId: number;
  operadorNome: string;
  compradorId: number | null;
  compradorNome: string | null;
  dataVenda: string;
  status: StatusVenda;
  subtotal: number;
  desconto: number;
  total: number;
  troco: number;
  observacao: string | null;
  itens: ItemVenda[];
  pagamentos: PagamentoVenda[];
}

export interface VendaInput {
  /** Cada item informa `produtoId` ou `codigoBarras`. */
  itens: { produtoId?: number; codigoBarras?: number; quantidade: number }[];
  pagamentos: { formaPagamento: FormaPagamento; valor: number }[];
  desconto?: number;
  /** Obrigatório quando houver pagamento A_PRAZO. */
  compradorId?: number;
  observacao?: string;
}

export interface CancelarVendaInput { motivo?: string }

export interface Debito {
  id: number;
  vendaId: number;
  compradorId: number;
  compradorNome: string;
  vendedorId: number;
  vendedorNome: string;
  valorTotal: number;
  valorPago: number;
  saldo: number;
  status: StatusDebito;
  dataPagamento: string | null;
  observacao: string | null;
  criadoEm: string;
  /** `null` na listagem; preenchido no detalhe. */
  pagamentos: PagamentoDebito[] | null;
}

export interface DebitoFiltro { compradorId?: number; status?: StatusDebito }
export interface PagamentoDebitoInput { formaPagamento: FormaRecebimento; valor: number; observacao?: string }
