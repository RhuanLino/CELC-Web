import { PaginaConteudo } from "@/modules/site/components/pagina-conteudo";
import { TextoComIndice } from "@/modules/site/components/texto";
import { estatutoSecoes } from "@/modules/site/conteudo/estatuto";
import { metadataDaPagina } from "@/modules/site/pagina";

export const metadata = metadataDaPagina("/a-casa/estatuto");

export default function Page() {
  return <PaginaConteudo href="/a-casa/estatuto"><TextoComIndice secoes={estatutoSecoes} /></PaginaConteudo>;
}
