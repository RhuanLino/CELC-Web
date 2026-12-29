import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { paginaPorHref, subpaginas, type Pagina } from "../data/paginas";
import { casa } from "../data/casa";

/** Moldura comum das páginas internas: título, descrição e conteúdo. */
export function PaginaConteudo({ href, children }: { href: string; children: ReactNode }) {
  const pagina = paginaPorHref(href);
  if (!pagina) throw new Error(`Página fora do menu: ${href}`);
  const secao = paginaPorHref(href.slice(0, href.lastIndexOf("/")));
  return (
    <main className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 print:py-0">
      <p className="eyebrow">{secao ? <Link href={secao.href} className="hover:underline">{secao.titulo}</Link> : casa.sigla}</p>
      <h1 className="section-title mt-5">{pagina.titulo}</h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-[#456372]">{pagina.descricao}</p>
      <div className="mt-12">{children}</div>
    </main>
  );
}

export function CartoesDePaginas({ paginas }: { paginas: Pagina[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {paginas.map((pagina) => (
        <li key={pagina.href}>
          <Link href={pagina.href} className="group flex h-full items-start justify-between gap-4 rounded-3xl bg-white p-6 hover:shadow-lg">
            <span>
              <strong className="font-serif text-xl font-normal text-[#173f59]">{pagina.titulo}</strong>
              {!pagina.pronta && <span className="ml-2 inline-block rounded-full bg-[#fdf0c8] px-2.5 py-0.5 text-xs font-semibold text-[#76530c]">Em breve</span>}
              <span className="mt-2 block text-sm leading-6 text-[#60767e]">{pagina.descricao}</span>
            </span>
            <ArrowRight className="mt-1 size-4 shrink-0 text-[#a97818] group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function CartoesDaSecao({ href }: { href: string }) {
  return <CartoesDePaginas paginas={subpaginas(href)} />;
}
