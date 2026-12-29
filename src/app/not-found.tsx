import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import SiteLayout from "./(site)/layout";

export default function NotFound() {
  return (
    <SiteLayout>
      <main className="mx-auto max-w-2xl px-5 py-24 text-center sm:px-8">
        <Compass className="mx-auto size-14 text-[#a97818]" strokeWidth={1.3} aria-hidden="true" />
        <h1 className="mt-6 font-serif text-4xl">Página não encontrada</h1>
        <p className="mt-4 leading-7 text-[#58717d]">O endereço pode ter mudado ou não existe mais.</p>
        <Link href="/" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#123f59] px-6 py-3.5 font-bold text-white hover:bg-[#0b5277]"><ArrowLeft className="size-4" aria-hidden="true" />Voltar ao início</Link>
      </main>
    </SiteLayout>
  );
}
