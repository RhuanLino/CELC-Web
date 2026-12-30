export interface Pagina {
  href: string;
  titulo: string;
  descricao: string;
  /** Só páginas prontas entram no sitemap e podem ser indexadas. */
  pronta?: boolean;
}

export interface GrupoMenu {
  label: string;
  paginas: Pagina[];
}

const aCasa: Pagina = { href: "/a-casa", titulo: "A Casa", descricao: "Missão, histórico, diretoria e estatuto da C.E.L.C.", pronta: true };
export const estatuto: Pagina = { href: "/a-casa/estatuto", titulo: "Estatuto", descricao: "Texto completo do estatuto social da C.E.L.C.", pronta: true };
export const privacidade: Pagina = { href: "/privacidade", titulo: "Política de privacidade", descricao: "Como cuidamos dos dados que você nos envia pelo site.", pronta: true };

const atendimentos: Pagina[] = [
  { href: "/atendimentos", titulo: "Atendimentos", descricao: "Conheça as formas de receber assistência espiritual na casa.", pronta: true },
  { href: "/atendimentos/ao-publico", titulo: "Atendimento ao público", descricao: "Palestra, passes e orientação aos domingos.", pronta: true },
  { href: "/atendimentos/a-distancia", titulo: "Tratamento à distância", descricao: "Pedidos de preces e irradiação espiritual.", pronta: true },
];

const terapias: Pagina[] = [
  { href: "/terapias", titulo: "Terapias", descricao: "Os trabalhos de assistência e tratamento espiritual da casa.", pronta: true },
  { href: "/terapias/palestra-publica", titulo: "Palestra pública", descricao: "Estudo e reflexão abertos a todos." },
  { href: "/terapias/passe-magnetico", titulo: "Passe magnético", descricao: "Transmissão de fluidos para renovação e equilíbrio.", pronta: true },
  { href: "/terapias/desobsessao", titulo: "Desobsessão", descricao: "CTP — Corrente de Tratamento Psíquico." },
  { href: "/terapias/corrente-de-cura", titulo: "Corrente de cura", descricao: "CME — Corrente Médica Espiritual." },
  { href: "/terapias/orientacao-espiritual", titulo: "Orientação espiritual", descricao: "Escuta e direcionamento para quem busca apoio." },
];

const projetos: Pagina[] = [
  { href: "/projetos-sociais", titulo: "Projetos sociais", descricao: "Cesta básica, sopa fraterna, campanhas e apoio às famílias.", pronta: true },
  { href: "/mocidade", titulo: "Mocidade", descricao: "Projeto Jovem: formando cidadãos de bem.", pronta: true },
  { href: "/recanto-dos-idosos", titulo: "Recanto dos Idosos", descricao: "Convivência, cuidado e aprendizado na terceira idade.", pronta: true },
];

const escolas: Pagina[] = [
  { href: "/escolas", titulo: "Escolas", descricao: "Estudo e formação para crianças, jovens e adultos.", pronta: true },
  { href: "/escolas/epom", titulo: "EPOM", descricao: "Escola Preparatória de Obreiros Médiuns.", pronta: true },
  { href: "/escolas/melc", titulo: "MELC", descricao: "Mocidade Espírita Luz do Caminho.", pronta: true },
  { href: "/escolas/etecj", titulo: "ETECJ", descricao: "Escola Templária Essênia Cristã de Jessé.", pronta: true },
  { href: "/escolas/escola-infantil", titulo: "Escola infantil", descricao: "Educação para crianças de 4 e 5 anos." },
];

const noticias: Pagina = { href: "/noticias", titulo: "Notícias e eventos", descricao: "O que está acontecendo na casa.", pronta: true };

const comoAjudar: Pagina = { href: "/como-ajudar", titulo: "Como ajudar", descricao: "Doações e voluntariado para manter os projetos da casa.", pronta: true };
const contato: Pagina = { href: "/contato", titulo: "Contato", descricao: "Endereço, mapa e canais de atendimento.", pronta: true };

/** Grupo com uma página vira link direto; com mais de uma, vira submenu. */
export const menu: GrupoMenu[] = [
  { label: "A Casa", paginas: [aCasa] },
  { label: "Atendimentos", paginas: atendimentos },
  { label: "Terapias", paginas: terapias },
  { label: "Projetos sociais", paginas: projetos },
  { label: "Escolas", paginas: escolas },
  { label: "Notícias", paginas: [noticias] },
  { label: "Como ajudar", paginas: [comoAjudar] },
  { label: "Contato", paginas: [contato] },
];

export const paginas: Pagina[] = [...menu.flatMap((grupo) => grupo.paginas), estatuto, privacidade];

export function paginaPorHref(href: string): Pagina | undefined {
  return paginas.find((pagina) => pagina.href === href);
}

/** Páginas abaixo de uma seção: `subpaginas("/terapias")` não inclui a própria `/terapias`. */
export function subpaginas(secao: string): Pagina[] {
  return paginas.filter((pagina) => pagina.href.startsWith(`${secao}/`));
}
