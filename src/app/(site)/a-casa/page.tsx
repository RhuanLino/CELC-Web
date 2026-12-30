import Link from "next/link";
import { ArrowRight, ScrollText } from "lucide-react";
import { PaginaConteudo } from "@/modules/site/components/pagina-conteudo";
import { Texto } from "@/modules/site/components/texto";
import { conselhoFiscal, diretoria, historicoHoje, linhaDoTempo, missao } from "@/modules/site/conteudo/institucional";
import { casa } from "@/modules/site/data/casa";
import { metadataDaPagina } from "@/modules/site/pagina";

export const metadata = metadataDaPagina("/a-casa");

const atalhos = [["#missao", "Missão"], ["#historico", "Histórico"], ["#diretoria", "Diretoria"], ["#estatuto", "Estatuto"]];
const titulo = "font-serif text-3xl text-[#173f59] sm:text-4xl";

export default function Page() {
  return (
    <PaginaConteudo href="/a-casa">
      <nav aria-label="Nesta página" className="flex flex-wrap gap-3">
        {atalhos.map(([href, label]) => <a key={href} href={href} className="rounded-full border border-[#d8cda9] px-5 py-2 text-sm font-semibold text-[#0b5277] hover:bg-white">{label}</a>)}
      </nav>

      <section id="missao" className="mt-16 scroll-mt-8">
        <h2 className={titulo}>Missão institucional</h2>
        <div className="mt-8 grid gap-10 lg:grid-cols-2">
          <Texto blocos={[missao.citacao]} />
          <ol className="space-y-4">
            {missao.objetivos.map((objetivo, indice) => <li key={objetivo} className="flex items-center gap-5 rounded-3xl bg-white p-6 leading-7 text-[#456372]"><span className="font-serif text-3xl text-[#b07c15]" aria-hidden="true">{indice + 1}</span>{objetivo}</li>)}
          </ol>
        </div>
      </section>

      <section id="historico" className="mt-20 scroll-mt-8">
        <h2 className={titulo}>Nossa história</h2>
        <ol className="mt-8 max-w-4xl border-l border-[#d8b45a]">
          {linhaDoTempo.map(({ quando, texto }) => (
            <li key={quando} className="relative pb-9 pl-8 last:pb-0">
              <span className="absolute -left-[7px] top-2 size-3.5 rounded-full border-2 border-[#f7f4ed] bg-[#b07c15]" aria-hidden="true" />
              <h3 className="font-serif text-xl text-[#8a6a1f]">{quando}</h3>
              <p className="mt-2 leading-8 text-[#456372]">{texto}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12"><Texto blocos={[...historicoHoje, { tipo: "citacao", texto: `“${casa.lema.texto}”`, fonte: casa.lema.autor }]} /></div>
      </section>

      <section id="diretoria" className="mt-20 scroll-mt-8">
        <h2 className={titulo}>Diretoria</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl bg-white p-7 sm:p-8">
            <h3 className="font-serif text-2xl">Diretoria Executiva</h3>
            <dl className="mt-5 divide-y divide-[#eee7d6]">{diretoria.map(({ cargo, nome }) => <div key={cargo} className="py-3"><dt className="text-sm text-[#58717d]">{cargo}</dt><dd className="font-semibold">{nome}</dd></div>)}</dl>
          </div>
          <div className="rounded-3xl bg-white p-7 sm:p-8">
            <h3 className="font-serif text-2xl">Conselho Fiscal</h3>
            <ul className="mt-5 divide-y divide-[#eee7d6]">{conselhoFiscal.map((nome) => <li key={nome} className="py-4 font-semibold">{nome}</li>)}</ul>
          </div>
        </div>
      </section>

      <section id="estatuto" className="mt-20 scroll-mt-8 rounded-[2rem] bg-[#0a4668] p-8 text-white sm:p-12">
        <ScrollText className="size-9 text-[#f4ce6a]" aria-hidden="true" />
        <h2 className="mt-5 font-serif text-3xl sm:text-4xl">Estatuto social</h2>
        <p className="mt-4 max-w-2xl leading-7 text-white/75">A CELC é uma associação civil e organização religiosa, de natureza espiritualista, filantrópica, social e educativa, sem fins lucrativos. O estatuto define seus objetivos, sua administração e os direitos e deveres de seus membros.</p>
        <Link href="/a-casa/estatuto" className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-bold text-[#16445d] hover:bg-[#f4ce6a]">Ler o estatuto completo<ArrowRight className="size-4" aria-hidden="true" /></Link>
      </section>
    </PaginaConteudo>
  );
}
