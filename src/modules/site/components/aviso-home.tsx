import Link from "next/link";
import { ArrowRight, Megaphone } from "lucide-react";
import { avisos, avisosAtivos } from "../data/avisos";

export function AvisoHome() {
  const ativos = avisosAtivos(avisos, new Date());
  if (ativos.length === 0) return null;
  return (
    <section aria-label="Avisos" className="mb-8 grid max-w-2xl gap-3">
      {ativos.map(({ titulo, texto, link }) => (
        <div key={titulo} className="flex items-start gap-4 rounded-2xl bg-[#f4ce6a] p-5 text-[#123b52] shadow-xl">
          <Megaphone className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-bold">{titulo}</p>
            {texto && <p className="mt-1 text-sm leading-6">{texto}</p>}
            {link && <Link href={link.href} className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold underline">{link.label}<ArrowRight className="size-3.5" aria-hidden="true" /></Link>}
          </div>
        </div>
      ))}
    </section>
  );
}
