import { CartoesDaSecao, PaginaConteudo } from "@/modules/site/components/pagina-conteudo";
import { metadataDaPagina } from "@/modules/site/pagina";

export const metadata = metadataDaPagina("/escolas");

export default function Page() {
  return <PaginaConteudo href="/escolas"><CartoesDaSecao href="/escolas" /></PaginaConteudo>;
}
