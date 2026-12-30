import Image from "next/image";
import Link from "next/link";
import type { ComponentType } from "react";
import { Clock3, Mail, MapPin, MessageCircle } from "lucide-react";
import { casa } from "../data/casa";
import { privacidade } from "../data/paginas";

export function Rodape() {
  return (
    <footer id="contato" className="print:hidden bg-[#062f48] text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.2fr_1fr_1fr] lg:py-20">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid size-12 place-items-center rounded-full bg-white">
              <Image src="/celc-logo.png" alt="" width={27} height={41} />
            </span>
            <div>
              <strong className="font-serif text-xl tracking-[.13em]">C.E.L.C</strong>
              <p className="text-xs text-white/55">Casa Espiritualista Luz do Caminho</p>
            </div>
          </div>
          <p className="mt-6 max-w-md leading-7 text-white/60">Uma comunidade de fé, estudo e caridade a serviço do desenvolvimento humano e espiritual.</p>
          <div className="mt-7 flex gap-3">
            <Social href={casa.redes.instagram} label="Instagram" icon={Instagram} />
            <Social href={casa.redes.facebook} label="Facebook" icon={Facebook} />
            <Social href={casa.redes.youtube} label="YouTube" icon={Youtube} />
          </div>
        </div>
        <div>
          <h3 className="footer-title">Onde estamos</h3>
          <p className="mt-5 leading-7 text-white/70">{casa.endereco.rua}<br />{casa.endereco.complemento}<br />{casa.endereco.cidade}, CEP {casa.endereco.cep}</p>
          <p className="mt-4 flex items-center gap-2 text-sm text-white/55">
            <MapPin className="size-4" />{casa.endereco.referencia}</p>
        </div>
        <div>
          <h3 className="footer-title">Fale conosco</h3>
          <a href={casa.whatsapp.link} className="mt-5 flex items-center gap-3 text-lg font-semibold hover:text-[#f4ce6a]">
            <MessageCircle className="size-5" />{casa.whatsapp.numero}</a>
          <a href={`mailto:${casa.email}`} className="mt-4 flex items-center gap-3 break-all text-white/70 hover:text-[#f4ce6a]">
            <Mail className="size-5 shrink-0" />{casa.email}</a>
          <p className="mt-4 flex items-center gap-3 text-white/60">
            <Clock3 className="size-5" />{casa.atendimento}</p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-white/40 sm:flex-row sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} C.E.L.C. Todos os direitos reservados.</p>
          <Link href={privacidade.href} className="text-white/70 underline hover:text-white sm:mr-16">{privacidade.titulo}</Link>
        </div>
      </div>
    </footer>
  );
}

function Social({ href, label, icon: Icon }: { href: string; label: string; icon: ComponentType<{ className?: string }> }) { return <a href={href} aria-label={label} className="social-link"><Icon className="size-4" /></a>; }
function Facebook({ className }: { className?: string }) { return <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-8h2.8l.4-3h-3.2V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4Z" /></svg>; }
function Instagram({ className }: { className?: string }) { return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>; }
function Youtube({ className }: { className?: string }) { return <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 7.2a2.8 2.8 0 0 0-2-2C17.8 4.7 12 4.7 12 4.7s-5.8 0-7.6.5a2.8 2.8 0 0 0-2 2A29 29 0 0 0 2 12a29 29 0 0 0 .4 4.8 2.8 2.8 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.8 2.8 0 0 0 2-2A29 29 0 0 0 22 12a29 29 0 0 0-.4-4.8ZM10 15.2V8.8l5.5 3.2-5.5 3.2Z" /></svg>; }
