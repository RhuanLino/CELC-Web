import Link from "next/link";
import { Clock3, MapPin } from "lucide-react";
import { PaginaConteudo } from "@/modules/site/components/pagina-conteudo";
import { casa } from "@/modules/site/data/casa";
import { metadataDaPagina } from "@/modules/site/pagina";

export const metadata = metadataDaPagina("/atendimentos/ao-publico");

const trabalhos: { titulo: string; texto?: string }[] = [
  { titulo: "Palestra Pública" },
  { titulo: "Passe Espiritual" },
  { titulo: "Exame Espiritual" },
  { titulo: "Passe Terapêutico", texto: "Para pacientes que necessitam de atendimento especial (casos graves), portadores de doenças físicas e psíquicas." },
  { titulo: "Corrente de Tratamento Psíquico — C.T.P.", texto: "Corrente de desobsessão." },
  { titulo: "Pronto Socorro Espiritual à distância", texto: "Para casos graves de atendimento imediato a necessidades físicas ou psíquicas." },
  { titulo: "Irradiação Espiritual à distância", texto: "Para o lar e para o local de trabalho." },
  { titulo: "Corrente Médica Espiritual — C.M.E.", texto: "Diagnóstico e tratamento espiritual." },
  { titulo: "Serviço de Orientação Espiritual — S.O.E." },
  { titulo: "Prece aos Desencarnados" },
];

export default function Page() {
  return (
    <PaginaConteudo href="/atendimentos/ao-publico">
      <div className="flex flex-col gap-4 rounded-3xl bg-[#0a4668] p-7 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <p className="flex items-center gap-4 font-serif text-2xl"><Clock3 className="size-6 shrink-0 text-[#f4ce6a]" aria-hidden="true" />{casa.atendimento}</p>
        <Link href="/contato" className="inline-flex items-center gap-2 font-bold text-[#f4ce6a] hover:underline"><MapPin className="size-4" aria-hidden="true" />Como chegar</Link>
      </div>
      <ul className="mt-8 grid gap-4 md:grid-cols-2">
        {trabalhos.map(({ titulo, texto }) => <li key={titulo} className="rounded-3xl bg-white p-6"><h2 className="font-serif text-xl">{titulo}</h2>{texto && <p className="mt-2 leading-7 text-[#60767e]">{texto}</p>}</li>)}
      </ul>
    </PaginaConteudo>
  );
}
