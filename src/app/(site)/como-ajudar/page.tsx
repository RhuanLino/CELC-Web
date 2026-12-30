import { HandHeart, MessageCircle, Package, ShoppingBag } from "lucide-react";
import { BotaoCopiar } from "@/modules/site/components/botao-copiar";
import { PaginaConteudo } from "@/modules/site/components/pagina-conteudo";
import { casa } from "@/modules/site/data/casa";
import { metadataDaPagina } from "@/modules/site/pagina";

export const metadata = metadataDaPagina("/como-ajudar");

const { pix, banco, agencia, conta } = casa.doacao;
const formas = [
  { icon: Package, titulo: "Alimentos e roupas", texto: "Distribuímos cestas básicas e roupas para famílias carentes. Alimentos não perecíveis, leite em pó, agasalhos, cobertores, roupas de bebê e brinquedos são bem-vindos." },
  { icon: HandHeart, titulo: "Voluntariado", texto: "Aliste-se como voluntário e participe dos projetos da casa." },
  { icon: ShoppingBag, titulo: "Produtos e rifas", texto: "Você também ajuda adquirindo nossos produtos ou rifas." },
];

export default function Page() {
  return (
    <PaginaConteudo href="/como-ajudar">
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-[2rem] bg-[#0a4668] p-8 text-white sm:p-10">
          <h2 className="font-serif text-3xl">PIX</h2>
          <p className="mt-3 text-white/70">Chave CNPJ, em nome da {casa.nome}</p>
          <p className="mt-6 break-all font-serif text-2xl text-[#f4ce6a] sm:text-3xl">{pix}</p>
          <div className="mt-7 [&_button]:bg-white [&_button]:text-[#16445d] [&_button]:hover:bg-[#f4ce6a]"><BotaoCopiar texto={pix} rotulo="Copiar chave PIX" /></div>
        </section>
        <section className="rounded-[2rem] bg-white p-8 sm:p-10">
          <h2 className="font-serif text-3xl">Transferência bancária</h2>
          <dl className="my-6 space-y-3">
            {[["Banco", banco], ["Agência", agencia], ["Conta", conta], ["CNPJ", pix]].map(([rotulo, valor]) => <div key={rotulo} className="flex justify-between gap-4 border-b border-[#eee7d6] pb-3"><dt className="text-[#58717d]">{rotulo}</dt><dd className="text-right font-semibold">{valor}</dd></div>)}
          </dl>
          <BotaoCopiar texto={`${casa.nome}\nBanco: ${banco}\nAgência: ${agencia}\nConta: ${conta}\nCNPJ: ${pix}`} rotulo="Copiar dados bancários" />
        </section>
      </div>
      <h2 className="mb-6 mt-16 font-serif text-3xl">Outras formas de ajudar</h2>
      <ul className="grid gap-4 md:grid-cols-3">
        {formas.map(({ icon: Icon, titulo, texto }) => <li key={titulo} className="rounded-3xl bg-white p-7"><Icon className="size-8 text-[#b07c15]" strokeWidth={1.5} aria-hidden="true" /><h3 className="mt-5 font-serif text-xl">{titulo}</h3><p className="mt-2 leading-7 text-[#60767e]">{texto}</p></li>)}
      </ul>
      <p className="mt-10 font-serif text-2xl text-[#0b5277]">Toda doação é bem-vinda!</p>
      <a href={casa.whatsapp.link} className="mt-5 inline-flex items-center gap-2 font-bold text-[#0b5277] hover:underline"><MessageCircle className="size-4" aria-hidden="true" />Combine sua doação pelo WhatsApp {casa.whatsapp.numero}</a>
    </PaginaConteudo>
  );
}
