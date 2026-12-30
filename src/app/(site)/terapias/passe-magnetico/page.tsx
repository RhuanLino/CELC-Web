import { PaginaConteudo } from "@/modules/site/components/pagina-conteudo";
import { Texto } from "@/modules/site/components/texto";
import type { Bloco } from "@/modules/site/conteudo/tipos";
import { metadataDaPagina } from "@/modules/site/pagina";

export const metadata = metadataDaPagina("/terapias/passe-magnetico");

const blocos: Bloco[] = [
  { tipo: "p", texto: "O passe magnético, ou passe espírita, ou simplesmente passe, é o ato de transmissão de fluidos do médium passista para o paciente e/ou ação exercida também com fluidos dos Espíritos e da própria Natureza." },
  { tipo: "p", texto: "O médium que se dispõe a aplicar o passe doa fluidos vitais, movimentando pensamentos favoráveis, sentimentos de bem-estar, saúde, renovação física, psíquica e emocional, direcionados àquele que necessita de energias renovadoras." },
  { tipo: "p", texto: "O passe espiritual na CELC é realizado presencialmente, todos os domingos, a partir das 15h." },
  { tipo: "p", texto: "Por meio do passe, temos a possibilidade da renovação emocional, do reabastecimento para enfrentar os desafios e operar as mudanças em nossos pensamentos e ações, que nos irão auxiliar na conquista de um novo estado psíquico-emocional, pois a vida somente muda quando mudamos nossa conduta." },
];

export default function Page() {
  return <PaginaConteudo href="/terapias/passe-magnetico"><Texto blocos={blocos} /></PaginaConteudo>;
}
