import { PaginaConteudo } from "@/modules/site/components/pagina-conteudo";
import { TextoComIndice } from "@/modules/site/components/texto";
import { melcSecoes } from "@/modules/site/conteudo/melc";
import { metadataDaPagina } from "@/modules/site/pagina";

export const metadata = metadataDaPagina("/escolas/melc");

export default function Page() {
  return <PaginaConteudo href="/escolas/melc"><TextoComIndice secoes={melcSecoes} /></PaginaConteudo>;
}
