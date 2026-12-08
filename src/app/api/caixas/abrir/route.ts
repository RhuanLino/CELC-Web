import type { AbrirCaixaInput } from "@/modules/livraria/pdv-types";
import { caixaApi } from "@/lib/api/pdv";
import { invalidBody, readBody, respond } from "@/lib/api/route";

export async function POST(request: Request) {
  const body = await readBody<AbrirCaixaInput>(request);
  if (!body) return invalidBody();
  return respond(() => caixaApi.abrir(body), 201);
}
