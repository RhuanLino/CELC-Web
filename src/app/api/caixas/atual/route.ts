import { caixaApi } from "@/lib/api/pdv";
import { respond } from "@/lib/api/route";

/** 409 quando o usuário logado não tem caixa aberto. */
export async function GET() {
  return respond(() => caixaApi.atual());
}
