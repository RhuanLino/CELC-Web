import { ChevronDown } from "lucide-react";
import { ChamadaAjuda } from "@/modules/site/components/chamada-ajuda";
import { Galeria } from "@/modules/site/components/galeria";
import { CartoesDePaginas, PaginaConteudo } from "@/modules/site/components/pagina-conteudo";
import { projetos } from "@/modules/site/conteudo/projetos";
import { galerias } from "@/modules/site/data/galerias";
import { paginas } from "@/modules/site/data/paginas";
import { metadataDaPagina } from "@/modules/site/pagina";

export const metadata = metadataDaPagina("/projetos-sociais");

const comPaginaPropria = paginas.filter(({ href }) => href === "/mocidade" || href === "/recanto-dos-idosos");

export default function Page() {
  return (
    <PaginaConteudo href="/projetos-sociais">
      <p className="max-w-3xl leading-8 text-[#456372]">Reconhecida como entidade filantrópica pela prefeitura municipal de Luziânia, a CELC assiste diversas famílias carentes, crianças, jovens e idosos da região do Entorno Sul.</p>
      <nav aria-label="Projetos" className="mt-8 flex flex-wrap gap-3">
        {projetos.map(({ id, titulo }) => <a key={id} href={`#${id}`} className="rounded-full border border-[#d8cda9] px-5 py-2 text-sm font-semibold text-[#0b5277] hover:bg-white">{titulo}</a>)}
      </nav>

      <div className="mt-12 space-y-8">
        {projetos.map(({ id, titulo, resumo, publico, numeros, comoAjudar, detalhes }) => (
          <section key={id} id={id} className="scroll-mt-8 rounded-[2rem] bg-white p-7 sm:p-10">
            <h2 className="font-serif text-3xl text-[#173f59]">{titulo}</h2>
            <p className="mt-3 max-w-3xl text-lg leading-8 text-[#0b5277]">{resumo}</p>
            <div className="mt-7 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
              <div><h3 className="font-bold">Quem é atendido</h3><p className="mt-2 leading-8 text-[#456372]">{publico}</p></div>
              <div><h3 className="font-bold">O que doar</h3><ul className="mt-2 list-disc space-y-1 pl-5 leading-7 text-[#456372] marker:text-[#a97818]">{comoAjudar.map((item) => <li key={item}>{item}</li>)}</ul></div>
            </div>
            <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-5 border-t border-[#eee7d6] pt-7">
              {numeros.map(({ valor, rotulo }) => <div key={rotulo} className="flex max-w-44 flex-col-reverse justify-end"><dt className="text-sm leading-5 text-[#58717d]">{rotulo}</dt><dd className="font-serif text-3xl text-[#b07c15]">{valor}</dd></div>)}
            </dl>
            {galerias[id] && <div className="mt-8"><Galeria titulo={titulo} fotos={galerias[id]} /></div>}
            {detalhes?.map((detalhe) => (
              <details key={detalhe.titulo} className="group mt-6 rounded-2xl border border-[#e5ddc9] p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">{detalhe.titulo}<ChevronDown className="size-4 shrink-0 group-open:rotate-180" aria-hidden="true" /></summary>
                <dl className="mt-4 grid gap-x-10 sm:grid-cols-2">{detalhe.itens.map(([nome, quantidade]) => <div key={nome} className="flex justify-between gap-4 border-b border-[#eee7d6] py-2 text-sm"><dt className="text-[#456372]">{nome}</dt><dd className="shrink-0 font-semibold">{quantidade}</dd></div>)}</dl>
              </details>
            ))}
          </section>
        ))}
      </div>
      <p className="mt-5 text-sm text-[#58717d]">Números de um ano de atividade, divulgados pela casa na apresentação “Praticando a caridade há 45 anos”.</p>

      <h2 className="mb-6 mt-16 font-serif text-3xl">Conheça também</h2>
      <CartoesDePaginas paginas={comPaginaPropria} />
      <ChamadaAjuda />
    </PaginaConteudo>
  );
}
