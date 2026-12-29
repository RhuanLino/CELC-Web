import Link from "next/link";
import { ArrowLeft, Construction, MessageCircle } from "lucide-react";
import { casa } from "../data/casa";
import { PaginaConteudo } from "./pagina-conteudo";

export function EmDesenvolvimento({ href }: { href: string }) {
  return (
    <PaginaConteudo href={href}>
      <AvisoDesenvolvimento titulo="Página em desenvolvimento" texto="Estamos preparando este conteúdo com carinho. Enquanto isso, fale com a gente pelo WhatsApp para tirar suas dúvidas.">
        <Link href="/" className="inline-flex items-center justify-center gap-2 rounded-full border border-[#123f59]/30 px-6 py-3.5 font-bold text-[#123f59] hover:bg-white"><ArrowLeft className="size-4" aria-hidden="true" />Voltar ao início</Link>
      </AvisoDesenvolvimento>
    </PaginaConteudo>
  );
}

export function AvisoDesenvolvimento({ titulo, texto, children }: { titulo: string; texto: string; children?: React.ReactNode }) {
  return (
    <section className="rounded-[2rem] border border-dashed border-[#d8b45a] bg-[#fdf8ea] px-6 py-12 text-center sm:px-12">
      <span className="mx-auto grid size-20 place-items-center rounded-full bg-[#f4ce6a] text-[#16445d]"><Construction className="size-9" aria-hidden="true" /></span>
      <h2 className="mt-7 font-serif text-3xl text-[#173f59]">{titulo}</h2>
      <p className="mx-auto mt-4 max-w-xl leading-7 text-[#58717d]">{texto}</p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <a href={casa.whatsapp.link} className="inline-flex items-center justify-center gap-2 rounded-full bg-[#123f59] px-6 py-3.5 font-bold text-white hover:bg-[#0b5277]"><MessageCircle className="size-4" aria-hidden="true" />{casa.whatsapp.numero}</a>
        {children}
      </div>
    </section>
  );
}
