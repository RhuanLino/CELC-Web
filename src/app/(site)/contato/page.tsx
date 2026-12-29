import type { ReactNode } from "react";
import { Clock3, Mail, MapPin, MessageCircle, Navigation } from "lucide-react";
import { FormularioContato } from "@/modules/site/components/formularios";
import { PaginaConteudo } from "@/modules/site/components/pagina-conteudo";
import { casa } from "@/modules/site/data/casa";
import { metadataDaPagina } from "@/modules/site/pagina";

export const metadata = metadataDaPagina("/contato");

const { endereco, mapa } = casa;
const ponto = `${mapa.latitude},${mapa.longitude}`;

function Item({ icon: Icon, titulo, children }: { icon: typeof Mail; titulo: string; children: ReactNode }) {
  return <li className="flex gap-5"><span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#f2cd68]/40"><Icon className="size-5 text-[#16445d]" aria-hidden="true" /></span><div className="min-w-0"><h2 className="font-serif text-xl">{titulo}</h2><div className="mt-1 leading-7 text-[#456372]">{children}</div></div></li>;
}

export default function Page() {
  return (
    <PaginaConteudo href="/contato">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
        <ul className="space-y-8">
          <Item icon={MapPin} titulo="Sede social">{endereco.rua}<br />{endereco.complemento}<br />{endereco.cidade}, CEP {endereco.cep}<br />{endereco.referencia} — Centro Universitário</Item>
          <Item icon={Clock3} titulo="Atendimento ao público">{casa.atendimento}</Item>
          <Item icon={MessageCircle} titulo="WhatsApp"><a href={casa.whatsapp.link} className="font-semibold text-[#0b5277] hover:underline">{casa.whatsapp.numero}</a></Item>
          <Item icon={Mail} titulo="E-mail"><a href={`mailto:${casa.email}`} className="break-all font-semibold text-[#0b5277] hover:underline">{casa.email}</a></Item>
        </ul>
        <section aria-label="Mapa" id="mapa" className="scroll-mt-8">
          <iframe src={`https://www.google.com/maps?q=${ponto}&z=16&hl=pt-BR&output=embed`} title={`Mapa com a localização da ${casa.nome}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[420px] w-full rounded-[2rem] border-0 bg-[#e6ede6]" />
          <a href={`https://www.google.com/maps/dir/?api=1&destination=${ponto}`} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#123f59] px-6 py-3.5 font-bold text-white hover:bg-[#0b5277]"><Navigation className="size-4" aria-hidden="true" />Traçar rota</a>
        </section>
      </div>
      <section id="mensagem" className="mt-16 scroll-mt-8">
        <h2 className="mb-6 font-serif text-3xl">Envie uma mensagem</h2>
        <FormularioContato />
      </section>
    </PaginaConteudo>
  );
}
