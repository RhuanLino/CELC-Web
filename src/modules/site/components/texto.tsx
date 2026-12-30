import { ChevronDown } from "lucide-react";
import type { Bloco, Secao } from "../conteudo/tipos";

const marcadores = { romano: "list-[upper-roman]", letra: "list-[lower-alpha]" } as const;

function BlocoTexto({ bloco }: { bloco: Bloco }) {
  switch (bloco.tipo) {
    case "subtitulo":
      return <h3 className="pt-3 font-serif text-xl text-[#173f59]">{bloco.texto}</h3>;
    case "citacao":
      return (
        <blockquote className="border-l-2 border-[#d8b45a] pl-6 font-serif text-lg italic leading-8 text-[#0b5277]">
          {bloco.texto}
          {bloco.fonte && <footer className="mt-2 font-sans text-sm not-italic text-[#58717d]">{bloco.fonte}</footer>}
        </blockquote>
      );
    case "lista": {
      const itens = bloco.itens.map((item) => <li key={item} className="pl-1">{item}</li>);
      if (!bloco.marcador) return <ul className="list-disc space-y-2 pl-6 marker:text-[#a97818]">{itens}</ul>;
      return <ol start={bloco.inicio} className={`space-y-2 marker:text-[#a97818] ${marcadores[bloco.marcador]} ${bloco.marcador === "letra" ? "pl-16" : "pl-10"}`}>{itens}</ol>;
    }
    default:
      return <p>{bloco.texto}</p>;
  }
}

export function Texto({ blocos }: { blocos: Bloco[] }) {
  return <div className="max-w-3xl space-y-4 leading-8 text-[#456372]">{blocos.map((bloco, indice) => <BlocoTexto key={indice} bloco={bloco} />)}</div>;
}

function ItensDoIndice({ secoes }: { secoes: Secao[] }) {
  return (
    <ul className="space-y-1 text-sm">
      {secoes.map(({ id, titulo }) => <li key={id}><a href={`#${id}`} className="block rounded-lg px-3 py-2 leading-5 text-[#456372] hover:bg-white hover:text-[#0b5277]">{titulo}</a></li>)}
    </ul>
  );
}

/** Texto longo com índice: lateral no desktop, recolhido no celular. */
export function TextoComIndice({ secoes }: { secoes: Secao[] }) {
  return (
    <div className="lg:grid lg:grid-cols-[17rem_1fr] lg:gap-14 print:block">
      <details className="group mb-10 rounded-2xl border border-[#e5ddc9] p-4 lg:hidden print:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between font-semibold [&::-webkit-details-marker]:hidden">Nesta página<ChevronDown className="size-4 group-open:rotate-180" aria-hidden="true" /></summary>
        <nav aria-label="Nesta página" className="mt-3"><ItensDoIndice secoes={secoes} /></nav>
      </details>
      <nav aria-label="Nesta página" className="hidden self-start lg:sticky lg:top-8 lg:block lg:max-h-[calc(100vh-4rem)] lg:overflow-y-auto print:hidden">
        <p className="mb-3 px-3 text-xs font-black uppercase tracking-[.2em] text-[#a97818]">Nesta página</p>
        <ItensDoIndice secoes={secoes} />
      </nav>
      <div className="space-y-14">
        {secoes.map(({ id, titulo, blocos }) => (
          <section key={id} id={id} className="scroll-mt-8">
            <h2 className="mb-5 font-serif text-2xl leading-tight text-[#173f59] sm:text-3xl">{titulo}</h2>
            <Texto blocos={blocos} />
          </section>
        ))}
      </div>
    </div>
  );
}
