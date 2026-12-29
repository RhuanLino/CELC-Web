import { PaginaConteudo } from "@/modules/site/components/pagina-conteudo";
import { Texto } from "@/modules/site/components/texto";
import { metadataDaPagina } from "@/modules/site/pagina";

export const metadata = metadataDaPagina("/escolas/etecj");

export default function Page() {
  return (
    <PaginaConteudo href="/escolas/etecj">
      <Texto blocos={[{ tipo: "p", texto: "Escola Esotérica. A Escola Templária Essênia Cristã de Jessé, denominada abreviadamente de E.·.T.·.E.·.C.·.J.·., foi fundada em 10 de abril de 1976." }]} />
    </PaginaConteudo>
  );
}
