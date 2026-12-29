"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, LogIn, Menu, X } from "lucide-react";
import { menu } from "../data/paginas";
import { Marca } from "./marca";

const MENU_CELULAR = "menu-celular";

export function Cabecalho() {
  const caminho = usePathname();
  // Um só estado: o label do submenu aberto no desktop ou o menu do celular.
  const [aberto, setAberto] = useState<string | null>(null);
  const ref = useRef<HTMLElement>(null);
  const fechar = () => setAberto(null);
  const alternar = (nome: string) => setAberto((atual) => (atual === nome ? null : nome));

  useEffect(() => {
    if (!aberto) return;
    function aoTeclar(evento: KeyboardEvent) {
      if (evento.key !== "Escape") return;
      setAberto(null);
      ref.current?.querySelector<HTMLElement>('[aria-expanded="true"]')?.focus();
    }
    function aoSair(evento: Event) {
      if (!ref.current?.contains(evento.target as Node)) setAberto(null);
    }
    document.addEventListener("keydown", aoTeclar);
    document.addEventListener("pointerdown", aoSair);
    document.addEventListener("focusin", aoSair);
    return () => {
      document.removeEventListener("keydown", aoTeclar);
      document.removeEventListener("pointerdown", aoSair);
      document.removeEventListener("focusin", aoSair);
    };
  }, [aberto]);

  const atual = (href: string) => (caminho === href ? "page" : undefined);
  const noGrupo = (hrefs: string[]) => hrefs.some((href) => caminho === href || caminho.startsWith(`${href}/`));
  const fundo = caminho === "/" ? "absolute inset-x-0 top-0 bg-[#082f49]/15 backdrop-blur-md" : "relative bg-[#083754]";

  return (
    <header ref={ref} className={`z-30 print:hidden border-b border-white/20 text-white ${fundo}`}>
      <div className="mx-auto flex h-24 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Marca />

        <div className="flex items-center gap-3 xl:gap-5">
          <nav className="hidden items-center gap-4 text-sm font-medium xl:flex 2xl:gap-5" aria-label="Navegação principal">
            {menu.map(({ label, paginas }, indice) => {
              const destaque = noGrupo(paginas.map((pagina) => pagina.href)) ? "text-[#f5c95b]" : "";
              if (paginas.length === 1) {
                return <Link key={label} href={paginas[0].href} aria-current={atual(paginas[0].href)} onClick={fechar} className={`whitespace-nowrap hover:text-[#f5c95b] ${destaque}`}>{label}</Link>;
              }
              const expandido = aberto === label;
              return (
                <div key={label} className="relative">
                  <button type="button" aria-expanded={expandido} aria-controls={`submenu-${indice}`} onClick={() => alternar(label)} className={`flex cursor-pointer items-center gap-1 whitespace-nowrap py-2 hover:text-[#f5c95b] ${destaque}`}>
                    {label}<ChevronDown className={`size-4 transition ${expandido ? "rotate-180" : ""}`} aria-hidden="true" />
                  </button>
                  <ul id={`submenu-${indice}`} hidden={!expandido} className="absolute left-1/2 top-full mt-3 w-64 -translate-x-1/2 rounded-2xl bg-white p-2 text-[#173f59] shadow-2xl">
                    {paginas.map((pagina) => (
                      <li key={pagina.href}><Link href={pagina.href} aria-current={atual(pagina.href)} onClick={fechar} className="block rounded-xl px-4 py-2.5 hover:bg-[#e8efe9] aria-[current=page]:bg-[#e8efe9] aria-[current=page]:font-bold">{pagina.titulo}</Link></li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </nav>

          <Link href="/login" onClick={fechar} className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/35 px-5 py-2.5 text-sm font-semibold hover:bg-white hover:text-[#0b4b70]">
            <LogIn className="size-4" aria-hidden="true" />Login
          </Link>

          <button type="button" aria-label={aberto === MENU_CELULAR ? "Fechar menu" : "Abrir menu"} aria-expanded={aberto === MENU_CELULAR} aria-controls={MENU_CELULAR} onClick={() => alternar(MENU_CELULAR)} className="grid size-11 cursor-pointer place-items-center rounded-full border border-white/35 xl:hidden">
            {aberto === MENU_CELULAR ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav id={MENU_CELULAR} hidden={aberto !== MENU_CELULAR} aria-label="Navegação principal" className="absolute inset-x-0 top-full max-h-[calc(100dvh-6rem)] overflow-y-auto bg-white px-5 py-4 text-[#173f59] shadow-2xl sm:px-8 xl:hidden">
        {menu.map(({ label, paginas }) => paginas.length === 1
          ? <Link key={label} href={paginas[0].href} aria-current={atual(paginas[0].href)} onClick={fechar} className="block border-b border-[#e5ddc9] py-4 font-semibold last:border-0">{label}</Link>
          : (
            <details key={label} className="group border-b border-[#e5ddc9]">
              <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-semibold [&::-webkit-details-marker]:hidden">{label}<ChevronDown className="size-4 transition group-open:rotate-180" aria-hidden="true" /></summary>
              <ul className="pb-3 pl-4">
                {paginas.map((pagina) => <li key={pagina.href}><Link href={pagina.href} aria-current={atual(pagina.href)} onClick={fechar} className="block py-2.5 text-[#456372] aria-[current=page]:font-bold aria-[current=page]:text-[#0b5277]">{pagina.titulo}</Link></li>)}
              </ul>
            </details>
          ))}
      </nav>
    </header>
  );
}
