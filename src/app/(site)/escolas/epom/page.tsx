import { PaginaConteudo } from "@/modules/site/components/pagina-conteudo";
import { TextoComIndice } from "@/modules/site/components/texto";
import { epomSecoes } from "@/modules/site/conteudo/epom";
import { metadataDaPagina } from "@/modules/site/pagina";

export const metadata = metadataDaPagina("/escolas/epom");

export default function Page() {
  return <PaginaConteudo href="/escolas/epom"><TextoComIndice secoes={epomSecoes} /></PaginaConteudo>;
}
