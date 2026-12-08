import { statusMessage } from "@/lib/api/messages";

/** Erro de uma rota `/api/*`, com o status HTTP (ex.: 409 = sem caixa aberto). */
export class HttpError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "HttpError";
    this.status = status;
  }
}

/** `fetch` para as rotas `/api/*` do próprio Next, que repassam ao backend com o token. */
export async function request<T>(url: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(url, {
      cache: "no-store",
      ...init,
      headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
    });
  } catch {
    throw new HttpError("Sem conexão com o servidor. Verifique a rede e tente novamente.", 0);
  }

  if (response.status === 204) return undefined as T;

  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    const message =
      payload && typeof payload === "object" && "message" in payload && typeof payload.message === "string" && payload.message.trim()
        ? payload.message
        : statusMessage(response.status);
    throw new HttpError(message, response.status);
  }

  return payload as T;
}

export const postJson = <T>(url: string, body: unknown) =>
  request<T>(url, { method: "POST", body: JSON.stringify(body) });
