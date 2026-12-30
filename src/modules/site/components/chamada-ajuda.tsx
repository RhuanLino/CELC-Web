import Link from "next/link";
import { HandHeart } from "lucide-react";

export function ChamadaAjuda() {
  return (
    <aside className="mt-16 flex flex-col gap-6 rounded-[2rem] bg-[#f0c85e] p-8 sm:p-10 md:flex-row md:items-center md:justify-between">
      <div>
        <h2 className="font-serif text-3xl text-[#123f59]">Faça parte desta corrente</h2>
        <p className="mt-2 leading-7 text-[#5e531f]">Sua doação ou seu tempo como voluntário mantêm estes projetos vivos.</p>
      </div>
      <Link href="/como-ajudar" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#123f59] px-6 py-3.5 font-bold text-white hover:bg-[#0b5277]">Como ajudar<HandHeart className="size-4" aria-hidden="true" /></Link>
    </aside>
  );
}
