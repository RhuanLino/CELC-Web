import type { Metadata } from "next";
import { BotaoWhatsapp } from "@/modules/site/components/botao-whatsapp";
import { Cabecalho } from "@/modules/site/components/cabecalho";
import { Rodape } from "@/modules/site/components/rodape";
import { casa } from "@/modules/site/data/casa";

export const metadata: Metadata = {
  metadataBase: new URL(casa.url),
  title: { default: `${casa.sigla} | ${casa.nome}`, template: `%s | ${casa.sigla}` },
  description: casa.descricao,
};

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#f7f4ed] text-[#173f59]">
      <Cabecalho />
      <div className="flex-1">{children}</div>
      <Rodape />
      <BotaoWhatsapp />
    </div>
  );
}
