import Image from "next/image";
import Link from "next/link";
import { casa } from "../data/casa";

export function Marca() {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-3" aria-label={`${casa.sigla} — Página inicial`}>
      <span className="grid size-14 place-items-center rounded-full bg-white/95 shadow-lg">
        <Image src="/celc-logo.png" alt="" width={32} height={49} priority />
      </span>
      <span>
        <strong className="block font-serif text-2xl leading-none tracking-[.14em]">{casa.sigla}</strong>
        <span className="mt-1 hidden text-[10px] uppercase leading-4 tracking-[.18em] text-white/80 sm:block xl:max-w-44">{casa.nome}</span>
      </span>
    </Link>
  );
}
