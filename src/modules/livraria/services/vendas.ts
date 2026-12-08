import type { CancelarVendaInput, Venda, VendaInput } from "../pdv-types";
import { postJson, request } from "./http";

const base = "/api/vendas";

export const vendaService = {
  list: (caixaId?: number) => request<Venda[]>(caixaId ? `${base}?caixaId=${caixaId}` : base),
  getById: (id: number) => request<Venda>(`${base}/${id}`),
  create: (input: VendaInput) => postJson<Venda>(base, input),
  cancelar: (id: number, input: CancelarVendaInput) => postJson<Venda>(`${base}/${id}/cancelar`, input),
};
