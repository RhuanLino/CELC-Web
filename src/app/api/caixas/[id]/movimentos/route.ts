import type { MovimentoCaixaInput } from "@/modules/livraria/pdv-types";
import { caixaApi } from "@/lib/api/pdv";
import { invalidBody, readBody, respond } from "@/lib/api/route";

type Context = { params: Promise<{ id: string }> };

export async function POST(request: Request, { params }: Context) {
  const { id } = await params;
  const body = await readBody<MovimentoCaixaInput>(request);
  if (!body) return invalidBody();
  return respond(() => caixaApi.movimentar(id, body), 201);
}
