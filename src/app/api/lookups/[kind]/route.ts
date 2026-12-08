import { apiErrorResponse } from "@/lib/api/client";
import { createLookup, isLookupKind } from "@/lib/api/livraria";

type Context = { params: Promise<{ kind: string }> };

export async function POST(request: Request, { params }: Context) {
  const { kind } = await params;
  if (!isLookupKind(kind)) {
    return Response.json({ message: "Cadastro auxiliar desconhecido." }, { status: 404 });
  }

  let nome: unknown;
  try {
    ({ nome } = await request.json());
  } catch {
    return Response.json({ message: "Requisição inválida." }, { status: 400 });
  }
  if (typeof nome !== "string" || nome.trim().length < 2) {
    return Response.json({ message: "Informe um nome com pelo menos 2 caracteres." }, { status: 400 });
  }

  try {
    return Response.json(await createLookup(kind, nome), { status: 201 });
  } catch (error) {
    return apiErrorResponse(error);
  }
}
