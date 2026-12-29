import { CartoesDaSecao, PaginaConteudo } from "@/modules/site/components/pagina-conteudo";
import { Texto } from "@/modules/site/components/texto";
import { metadataDaPagina } from "@/modules/site/pagina";

export const metadata = metadataDaPagina("/terapias");

export default function Page() {
  return (
    <PaginaConteudo href="/terapias">
      <Texto blocos={[{ tipo: "p", texto: "A CELC oferece aos assistidos várias terapias espirituais que visam atender às necessidades espirituais do indivíduo. Há trabalhos que requerem encaminhamento ou agendamento prévio e há outros em que a participação é livre. Os atendimentos de caráter espiritual da CELC são organizados por centros terapêuticos." }]} />
      <div className="mt-10"><CartoesDaSecao href="/terapias" /></div>
    </PaginaConteudo>
  );
}
