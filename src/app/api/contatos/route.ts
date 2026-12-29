import { encaminharFormulario } from "@/lib/api/formularios";
import { contatoSchema } from "@/modules/site/formularios";

export const POST = (request: Request) => encaminharFormulario(request, contatoSchema, "/contatos");
