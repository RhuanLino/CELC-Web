import { CartoesDaSecao, PaginaConteudo } from "@/modules/site/components/pagina-conteudo";
import { Texto } from "@/modules/site/components/texto";
import { metadataDaPagina } from "@/modules/site/pagina";

export const metadata = metadataDaPagina("/atendimentos");

export default function Page() {
  return (
    <PaginaConteudo href="/atendimentos">
      <Texto blocos={[{ tipo: "p", texto: "A CELC oferece aos assistidos vários atendimentos espirituais que visam o bem-estar físico e espiritual do indivíduo. Há trabalhos que requerem encaminhamento ou agendamento prévio e há outros em que a participação é livre. Os trabalhos são frequentados por aqueles que buscam Assistência Espiritual ou aqueles que simplesmente querem praticar sua religiosidade." }]} />
      <div className="mt-10"><CartoesDaSecao href="/atendimentos" /></div>
    </PaginaConteudo>
  );
}
