import { caixaApi } from "@/lib/api/pdv";
import { respond } from "@/lib/api/route";

export async function GET() {
  return respond(() => caixaApi.list());
}
