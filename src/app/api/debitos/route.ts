import type { DebitoFiltro, StatusDebito } from "@/modules/livraria/pdv-types";
import { debitoApi } from "@/lib/api/pdv";
import { respond } from "@/lib/api/route";

const statuses: StatusDebito[] = ["PENDENTE", "PARCIAL", "PAGO"];

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams;
  const filtro: DebitoFiltro = {};
  const compradorId = Number(query.get("compradorId"));
  if (Number.isSafeInteger(compradorId) && compradorId > 0) filtro.compradorId = compradorId;
  const status = query.get("status") as StatusDebito | null;
  if (status && statuses.includes(status)) filtro.status = status;
  return respond(() => debitoApi.list(filtro));
}
