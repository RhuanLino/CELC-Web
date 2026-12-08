import type { PagamentoDebitoInput } from "@/modules/livraria/pdv-types";
import { debitoApi } from "@/lib/api/pdv";
import { invalidBody, readBody, respond } from "@/lib/api/route";

type Context = { params: Promise<{ id: string }> };

export async function POST(request: Request, { params }: Context) {
  const { id } = await params;
  const body = await readBody<PagamentoDebitoInput>(request);
  if (!body) return invalidBody();
  return respond(() => debitoApi.pagar(id, body));
}
