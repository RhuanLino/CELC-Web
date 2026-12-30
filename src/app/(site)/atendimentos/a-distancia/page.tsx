import { FormularioPreces } from "@/modules/site/components/formularios";
import { PaginaConteudo } from "@/modules/site/components/pagina-conteudo";
import { metadataDaPagina } from "@/modules/site/pagina";

export const metadata = metadataDaPagina("/atendimentos/a-distancia");

const formas = [
  { titulo: "Irradiação espiritual", texto: "Preces e irradiações direcionadas ao lar e ao local de trabalho." },
  { titulo: "Pronto Socorro Espiritual", texto: "Para casos graves de atendimento imediato a necessidades físicas ou psíquicas." },
];

export default function Page() {
  return (
    <PaginaConteudo href="/atendimentos/a-distancia">
      <ul className="mb-8 grid gap-4 md:grid-cols-2">
        {formas.map(({ titulo, texto }) => <li key={titulo} className="rounded-3xl bg-white p-6"><h2 className="font-serif text-xl">{titulo}</h2><p className="mt-2 leading-7 text-[#60767e]">{texto}</p></li>)}
      </ul>
      <section id="pedido-de-preces" className="mt-14 scroll-mt-8">
        <h2 className="mb-6 font-serif text-3xl">Faça seu pedido de preces</h2>
        <FormularioPreces />
      </section>
    </PaginaConteudo>
  );
}
