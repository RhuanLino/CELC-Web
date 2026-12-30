import { debitoApi } from "@/lib/api/pdv";
import { respond } from "@/lib/api/route";

type Context = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Context) {
  const { id } = await params;
  return respond(() => debitoApi.getById(id));
}
