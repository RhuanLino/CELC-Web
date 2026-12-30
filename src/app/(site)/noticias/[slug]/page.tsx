import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { Texto } from "@/modules/site/components/texto";
import { formatarData, listarNoticias } from "@/modules/site/data/noticias";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return listarNoticias().map(({ slug }) => ({ slug }));
}

async function buscar(params: Props["params"]) {
  const { slug } = await params;
  return listarNoticias().find((noticia) => noticia.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, titulo, resumo, cartaz } = await buscar(params);
  return { title: titulo, description: resumo, alternates: { canonical: `/noticias/${slug}` }, openGraph: { title: titulo, description: resumo, images: cartaz } };
}

export default async function Page({ params }: Props) {
  const { titulo, resumo, data, quando, cartaz, descricaoCartaz, blocos } = await buscar(params);
  return (
    <main className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
      <Link href="/noticias" className="inline-flex items-center gap-2 font-bold text-[#0b5277] hover:underline"><ArrowLeft className="size-4" aria-hidden="true" />Notícias e eventos</Link>
      <article className={`mt-10 grid gap-12 ${cartaz ? "lg:grid-cols-2" : ""}`}>
        <div>
          <h1 className="section-title">{titulo}</h1>
          {data && <time dateTime={data} className="mt-4 block text-sm text-[#58717d]">{formatarData(data)}</time>}
          {quando && <p className="mt-5 flex items-center gap-2 font-semibold text-[#8a6a1f]"><CalendarDays className="size-5" aria-hidden="true" />{quando}</p>}
          <p className="my-6 text-lg leading-8 text-[#456372]">{resumo}</p>
          <Texto blocos={blocos} />
        </div>
        {cartaz && <Image src={cartaz} alt={descricaoCartaz ?? ""} width={900} height={900} preload sizes="(max-width: 1024px) 100vw, 600px" className="h-auto w-full rounded-[2rem]" />}
      </article>
    </main>
  );
}
