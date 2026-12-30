import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EmDesenvolvimento } from "./components/em-desenvolvimento";
import { paginaPorHref, subpaginas } from "./data/paginas";

export function metadataDaPagina(href: string): Metadata {
  const pagina = paginaPorHref(href);
  if (!pagina) return {};
  return {
    title: pagina.titulo,
    description: pagina.descricao,
    alternates: { canonical: href },
    ...(pagina.pronta ? {} : { robots: { index: false, follow: true } }),
  };
}

/** Tela provisória de uma rota do menu, até o conteúdo definitivo ficar pronto. */
export function PaginaProvisoria({ href }: { href: string }) {
  if (!paginaPorHref(href)) notFound();
  return <EmDesenvolvimento href={href} />;
}

/** Só as páginas ainda sem conteúdo: as prontas têm pasta própria. */
export function slugsDaSecao(secao: string) {
  return subpaginas(secao).filter((pagina) => !pagina.pronta).map((pagina) => ({ slug: pagina.href.slice(secao.length + 1) }));
}
