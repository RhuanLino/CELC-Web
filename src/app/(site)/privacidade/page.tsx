import { PaginaConteudo } from "@/modules/site/components/pagina-conteudo";
import { TextoComIndice } from "@/modules/site/components/texto";
import { privacidadeSecoes } from "@/modules/site/conteudo/privacidade";
import { metadataDaPagina } from "@/modules/site/pagina";

export const metadata = metadataDaPagina("/privacidade");

export default function Page() {
  return <PaginaConteudo href="/privacidade"><TextoComIndice secoes={privacidadeSecoes} /></PaginaConteudo>;
}
