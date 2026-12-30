import type { Debito, DebitoFiltro, PagamentoDebitoInput, StatusDebito } from "../pdv-types";
import { postJson, request } from "./http";

const base = "/api/debitos";

function list(filtro: DebitoFiltro = {}) {
  const query = new URLSearchParams();
  if (filtro.compradorId) query.set("compradorId", String(filtro.compradorId));
  if (filtro.status) query.set("status", filtro.status);
  const qs = query.toString();
  return request<Debito[]>(qs ? `${base}?${qs}` : base);
}

export const debitoService = {
  list,
  /** Vários status de uma vez (a API filtra um por chamada). Mais recentes primeiro. */
  async listByStatus(statuses: StatusDebito[], compradorId?: number): Promise<Debito[]> {
    const pages = await Promise.all(statuses.map((status) => list({ status, compradorId })));
    return pages.flat().sort((a, b) => b.criadoEm.localeCompare(a.criadoEm));
  },
  getById: (id: number) => request<Debito>(`${base}/${id}`),
  pagar: (id: number, input: PagamentoDebitoInput) => postJson<Debito>(`${base}/${id}/pagamentos`, input),
};
