import type { ZodType } from "zod";
import { api, ApiError } from "./client";
import { invalidBody, readBody } from "./route";

/**
 * Valida e repassa um formulário público ao backend, que o envia por e-mail para a casa.
 * O IP do visitante segue junto para o backend limitar envios repetidos.
 */
export async function encaminharFormulario(request: Request, schema: ZodType, path: string): Promise<Response> {
  const body = await readBody(request);
  if (!body) return invalidBody();

  const dados = schema.safeParse(body);
  if (!dados.success) return Response.json({ message: "Revise os campos do formulário." }, { status: 400 });

  const ip = request.headers.get("x-forwarded-for");
  try {
    // O backend responde só depois de entregar ao servidor de e-mail, o que pode passar dos 10s padrão.
    await api.post(path, dados.data, { withAuth: false, timeout: 30_000, headers: ip ? { "X-Forwarded-For": ip } : {} });
    return new Response(null, { status: 204 });
  } catch (error) {
    if (error instanceof ApiError && error.status === 429) {
      return Response.json({ message: "Recebemos muitos envios em pouco tempo. Tente de novo em uma hora." }, { status: 429 });
    }
    return Response.json({ message: "Não foi possível enviar agora." }, { status: 502 });
  }
}
