import Image from "next/image";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { PaginaConteudo } from "@/modules/site/components/pagina-conteudo";
import { formatarData, listarNoticias } from "@/modules/site/data/noticias";
import { metadataDaPagina } from "@/modules/site/pagina";

export const metadata = metadataDaPagina("/noticias");

export default function Page() {
  const noticias = listarNoticias();
  return (
    <PaginaConteudo href="/noticias">
      {noticias.length === 0 && <p className="text-[#456372]">Nenhuma notícia publicada no momento.</p>}
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {noticias.map(({ slug, titulo, resumo, data, quando, cartaz }) => (
          <li key={slug} className="relative overflow-hidden rounded-3xl bg-white hover:shadow-lg">
            {cartaz && <div className="relative aspect-square"><Image src={cartaz} alt="" fill sizes="(max-width: 640px) 100vw, 400px" className="object-cover" /></div>}
            <div className="p-7">
              {data && <time dateTime={data} className="text-sm text-[#58717d]">{formatarData(data)}</time>}
              <h2 className="font-serif text-2xl"><Link href={`/noticias/${slug}`} className="after:absolute after:inset-0">{titulo}</Link></h2>
              {quando && <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-[#8a6a1f]"><CalendarDays className="size-4" aria-hidden="true" />{quando}</p>}
              <p className="mt-3 leading-7 text-[#60767e]">{resumo}</p>
            </div>
          </li>
        ))}
      </ul>
    </PaginaConteudo>
  );
}
