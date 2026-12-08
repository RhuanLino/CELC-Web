import type { PaymentMethod } from "./types";

export const money = (value: number) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
export const dateTime = (value: string) => new Date(value).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" });
export const paymentLabels: Record<PaymentMethod, string> = { pix: "Pix", credit: "Cartão de crédito", debit: "Cartão de débito", cash: "Dinheiro", on_account: "A prazo" };
export const errorMessage = (error: unknown) => error instanceof Error ? error.message : "Não foi possível concluir. Tente novamente.";

/** Valor monetário → centavos inteiros, para somar sem erro de ponto flutuante. */
export const toCents = (value: number) => Math.round(value * 100);
export const fromCents = (cents: number) => cents / 100;
/** Lê um campo de valor ("10,50" ou "10.50"); vazio ou inválido vira NaN. */
export const parseMoney = (value: string) => (value.trim() ? Number(value.replace(",", ".")) : Number.NaN);

/**
 * Data ISO sem fuso vinda da API (ex.: "2026-12-06T17:30:38.27"), interpretada
 * como horário local e exibida em pt-BR.
 */
export function apiDateTime(value: string | null | undefined): string {
  if (!value) return "—";
  const [date, time = "00:00:00"] = value.split("T");
  const [y, m, d] = date.split("-").map(Number);
  const [hh, mm, ss] = time.replace(/[Z+].*$/, "").split(":").map((part) => Math.floor(Number(part)));
  const parsed = new Date(y, m - 1, d, hh || 0, mm || 0, ss || 0);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" });
}
