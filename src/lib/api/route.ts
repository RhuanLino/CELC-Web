import { apiErrorResponse } from "./client";

/** Executa uma chamada ao backend e devolve a resposta JSON (ou o erro padronizado). */
export async function respond<T>(action: () => Promise<T>, status = 200): Promise<Response> {
  try {
    const data = await action();
    return data === undefined || data === "" ? new Response(null, { status: 204 }) : Response.json(data, { status });
  } catch (error) {
    return apiErrorResponse(error);
  }
}

/**
 * Lê o corpo JSON de um POST. Devolve `null` (e quem chama responde 400) se o
 * corpo não for um objeto. As regras de negócio continuam sendo do backend.
 */
export async function readBody<T>(request: Request): Promise<T | null> {
  try {
    const body = await request.json();
    return body && typeof body === "object" && !Array.isArray(body) ? (body as T) : null;
  } catch {
    return null;
  }
}

export const invalidBody = () => Response.json({ message: "Requisição inválida." }, { status: 400 });
