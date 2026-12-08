import type { AbrirCaixaInput, Caixa, FecharCaixaInput, MovimentoCaixa, MovimentoCaixaInput } from "../pdv-types";
import { HttpError, postJson, request } from "./http";

const base = "/api/caixas";

export const caixaService = {
  /** Caixa aberto do usuário logado, ou `null` se não houver (a API responde 409). */
  async atual(): Promise<Caixa | null> {
    try {
      return await request<Caixa>(`${base}/atual`);
    } catch (error) {
      if (error instanceof HttpError && error.status === 409) return null;
      throw error;
    }
  },
  list: () => request<Caixa[]>(base),
  getById: (id: number | string) => request<Caixa>(`${base}/${encodeURIComponent(id)}`),
  abrir: (input: AbrirCaixaInput) => postJson<Caixa>(`${base}/abrir`, input),
  movimentar: (id: number, input: MovimentoCaixaInput) => postJson<MovimentoCaixa>(`${base}/${id}/movimentos`, input),
  fechar: (id: number, input: FecharCaixaInput) => postJson<Caixa>(`${base}/${id}/fechar`, input),
};
