import type {
  AbrirCaixaInput,
  Caixa,
  CancelarVendaInput,
  Debito,
  DebitoFiltro,
  FecharCaixaInput,
  MovimentoCaixa,
  MovimentoCaixaInput,
  PagamentoDebitoInput,
  Venda,
  VendaInput,
} from "@/modules/livraria/pdv-types";
import { api } from "./client";

/** Chamadas ao backend do PDV. Só roda no servidor (usado pelas rotas em `src/app/api`). */

const segment = (id: string) => encodeURIComponent(id);

export const caixaApi = {
  atual: () => api.get<Caixa>("/caixas/atual"),
  list: () => api.get<Caixa[]>("/caixas"),
  getById: (id: string) => api.get<Caixa>(`/caixas/${segment(id)}`),
  abrir: (input: AbrirCaixaInput) => api.post<Caixa>("/caixas/abrir", input),
  movimentar: (id: string, input: MovimentoCaixaInput) =>
    api.post<MovimentoCaixa>(`/caixas/${segment(id)}/movimentos`, input),
  fechar: (id: string, input: FecharCaixaInput) => api.post<Caixa>(`/caixas/${segment(id)}/fechar`, input),
};

export const vendaApi = {
  list: (caixaId?: string) => api.get<Venda[]>("/vendas", caixaId ? { params: { caixaId } } : undefined),
  getById: (id: string) => api.get<Venda>(`/vendas/${segment(id)}`),
  create: (input: VendaInput) => api.post<Venda>("/vendas", input),
  cancelar: (id: string, input: CancelarVendaInput) => api.post<Venda>(`/vendas/${segment(id)}/cancelar`, input),
};

export const debitoApi = {
  list: (filtro: DebitoFiltro) => api.get<Debito[]>("/debitos", { params: filtro }),
  getById: (id: string) => api.get<Debito>(`/debitos/${segment(id)}`),
  pagar: (id: string, input: PagamentoDebitoInput) => api.post<Debito>(`/debitos/${segment(id)}/pagamentos`, input),
};
