import { casa } from "../data/casa";
import type { Secao } from "./tipos";

export const privacidadeSecoes: Secao[] = [
  { id: "quem-somos", titulo: "Quem cuida dos seus dados", blocos: [
    { tipo: "p", texto: `A ${casa.nome} (${casa.sigla}) é a responsável pelos dados enviados pelos formulários públicos deste site. Esta política segue a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).` },
    { tipo: "p", texto: `Para qualquer assunto sobre seus dados, escreva para ${casa.email}.` },
  ] },
  { id: "o-que-coletamos", titulo: "O que coletamos e para quê", blocos: [
    { tipo: "lista", itens: [
      "Contato: nome, e-mail e mensagem, usados para responder a você.",
      "Pedido de preces: nome e motivo do pedido. Endereço, cidade, estado, e-mail e WhatsApp são opcionais. Usamos esses dados somente para o trabalho de preces e, se preciso, para falar com você.",
      "Endereço IP: usado por até uma hora para impedir envios repetidos. Ele fica só na memória do servidor.",
    ] },
    { tipo: "p", texto: "O pedido de preces pode revelar dados de saúde e de religião, que a lei considera sensíveis. Por isso, só o recebemos com a sua autorização expressa. Escreva apenas o necessário." },
  ] },
  { id: "onde-ficam", titulo: "Onde ficam e quem tem acesso", blocos: [
    { tipo: "p", texto: "Os formulários são enviados para o e-mail da casa e não são gravados no banco de dados do site. Só a equipe responsável pelo atendimento deve lê-los." },
    { tipo: "p", texto: "O e-mail da casa usa o Gmail, do Google, que pode guardar as mensagens em servidores fora do Brasil. Não vendemos seus dados nem os usamos para publicidade." },
    { tipo: "p", texto: "Guardamos as mensagens enquanto forem necessárias ao atendimento. Você pode pedir a exclusão antes disso." },
  ] },
  { id: "outros-servicos", titulo: "Cookies e outros serviços", blocos: [
    { tipo: "p", texto: "As páginas públicas não usam cookies de publicidade nem de análise de visitas. O acesso restrito a trabalhadores usa um cookie, necessário para manter o login." },
    { tipo: "p", texto: "A página de contato mostra um mapa do Google. Ao abrir o mapa, o WhatsApp ou nossas redes sociais, valem também as políticas de privacidade desses serviços." },
  ] },
  { id: "seus-direitos", titulo: "Seus direitos", blocos: [
    { tipo: "p", texto: "Você pode, a qualquer momento e sem custo:" },
    { tipo: "lista", itens: [
      "confirmar se temos dados seus e pedir uma cópia;",
      "corrigir dados incompletos ou errados;",
      "pedir a exclusão dos seus dados;",
      "cancelar a autorização dada no pedido de preces.",
    ] },
    { tipo: "p", texto: `Basta escrever para ${casa.email}. Se não ficar satisfeito com a resposta, você também pode procurar a Autoridade Nacional de Proteção de Dados (ANPD).` },
  ] },
];
