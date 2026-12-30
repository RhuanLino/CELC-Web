"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Foto } from "../data/galerias";

const botao = "absolute grid size-12 cursor-pointer place-items-center rounded-full bg-black/60 text-white hover:bg-black";

export function Galeria({ titulo, fotos }: { titulo: string; fotos: Foto[] }) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const [aberta, setAberta] = useState<number | null>(null);
  const mover = (passo: number) => setAberta((atual) => (atual === null ? null : (atual + passo + fotos.length) % fotos.length));

  function abrir(indice: number) {
    setAberta(indice);
    dialogo.current?.showModal();
  }

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4" aria-label={`Fotos: ${titulo}`}>
        {fotos.map(({ src, alt }, indice) => (
          <li key={src}>
            <button type="button" onClick={() => abrir(indice)} className="group relative block aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl bg-[#e6ede6]">
              <Image src={src} alt={alt} fill sizes="(max-width: 1024px) 50vw, 300px" className="object-cover transition group-hover:scale-105" />
              <span className="sr-only">Ampliar</span>
            </button>
          </li>
        ))}
      </ul>
      {/* Esc e o foco são tratados pelo próprio <dialog>. */}
      <dialog
        ref={dialogo}
        aria-label={`Fotos: ${titulo}`}
        onClose={() => setAberta(null)}
        onKeyDown={(evento) => {
          if (evento.key === "ArrowLeft") mover(-1);
          if (evento.key === "ArrowRight") mover(1);
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-[#04141f]/95 text-white"
      >
        {aberta !== null && (
          <div className="flex h-full flex-col p-4 sm:p-8">
            <div className="relative min-h-0 flex-1"><Image src={fotos[aberta].src} alt={fotos[aberta].alt} fill sizes="100vw" className="object-contain" /></div>
            <p aria-live="polite" className="pt-4 text-center">{fotos[aberta].alt} <span className="text-white/60">({aberta + 1} de {fotos.length})</span></p>
          </div>
        )}
        <button type="button" onClick={() => dialogo.current?.close()} aria-label="Fechar" className={`${botao} right-4 top-4`}><X className="size-6" aria-hidden="true" /></button>
        {fotos.length > 1 && (
          <>
            <button type="button" onClick={() => mover(-1)} aria-label="Foto anterior" className={`${botao} left-4 top-1/2`}><ChevronLeft className="size-6" aria-hidden="true" /></button>
            <button type="button" onClick={() => mover(1)} aria-label="Próxima foto" className={`${botao} right-4 top-1/2`}><ChevronRight className="size-6" aria-hidden="true" /></button>
          </>
        )}
      </dialog>
    </>
  );
}
