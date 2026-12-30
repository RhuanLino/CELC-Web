import type { VendaInput } from "@/modules/livraria/pdv-types";
import { vendaApi } from "@/lib/api/pdv";
import { invalidBody, readBody, respond } from "@/lib/api/route";

export async function GET(request: Request) {
  const caixaId = new URL(request.url).searchParams.get("caixaId") ?? undefined;
  return respond(() => vendaApi.list(caixaId));
}

export async function POST(request: Request) {
  const body = await readBody<VendaInput>(request);
  if (!body) return invalidBody();
  return respond(() => vendaApi.create(body), 201);
}
