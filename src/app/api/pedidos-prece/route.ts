import { encaminharFormulario } from "@/lib/api/formularios";
import { pedidoPreceSchema } from "@/modules/site/formularios";

export const POST = (request: Request) => encaminharFormulario(request, pedidoPreceSchema, "/pedidos-prece");
