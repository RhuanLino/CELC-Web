import { ChamadaAjuda } from "@/modules/site/components/chamada-ajuda";
import { PaginaConteudo } from "@/modules/site/components/pagina-conteudo";
import { TextoComIndice } from "@/modules/site/components/texto";
import { recantoSecoes } from "@/modules/site/conteudo/recanto";
import { metadataDaPagina } from "@/modules/site/pagina";

export const metadata = metadataDaPagina("/recanto-dos-idosos");

export default function Page() {
  return <PaginaConteudo href="/recanto-dos-idosos"><TextoComIndice secoes={recantoSecoes} /><ChamadaAjuda /></PaginaConteudo>;
}
