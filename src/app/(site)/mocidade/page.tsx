import Link from "next/link";
import { ArrowRight, BookOpenCheck, Guitar, Volleyball } from "lucide-react";
import { ChamadaAjuda } from "@/modules/site/components/chamada-ajuda";
import { Galeria } from "@/modules/site/components/galeria";
import { PaginaConteudo } from "@/modules/site/components/pagina-conteudo";
import { galerias } from "@/modules/site/data/galerias";
import { metadataDaPagina } from "@/modules/site/pagina";

export const metadata = metadataDaPagina("/mocidade");

const atividades = [
  { icon: Guitar, titulo: "Curso de violão" },
  { icon: Volleyball, titulo: "Esportes" },
  { icon: BookOpenCheck, titulo: "Reforço escolar" },
];

export default function Page() {
  return (
    <PaginaConteudo href="/mocidade">
      <p className="max-w-3xl leading-8 text-[#456372]">Jovens e crianças carentes são assistidos por nossos programas sociais.</p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-3">
        {atividades.map(({ icon: Icon, titulo }) => <li key={titulo} className="rounded-3xl bg-white p-7"><Icon className="size-8 text-[#b07c15]" strokeWidth={1.5} aria-hidden="true" /><h2 className="mt-5 font-serif text-xl">{titulo}</h2></li>)}
      </ul>
      <h2 className="mb-6 mt-14 font-serif text-3xl">Fotos</h2>
      <Galeria titulo="Mocidade" fotos={galerias.mocidade} />
      <Link href="/escolas/melc" className="mt-8 inline-flex items-center gap-2 font-bold text-[#0b5277] hover:underline">Conheça o regulamento da MELC<ArrowRight className="size-4" aria-hidden="true" /></Link>
      <ChamadaAjuda />
    </PaginaConteudo>
  );
}
