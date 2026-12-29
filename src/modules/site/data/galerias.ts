export interface Foto {
  src: string;
  /** Descreve a cena, sem identificar pessoas. */
  alt: string;
}

/** Para incluir uma foto, salve o arquivo em `public/galerias` e acrescente uma linha aqui. */
export const galerias: Record<string, Foto[]> = {
  "mocidade": [
    { src: "/galerias/mocidade/01.jpg", alt: "Jovens com violões no salão da casa" },
    { src: "/galerias/mocidade/02.jpg", alt: "Crianças e voluntários reunidos sob um arco de balões" },
    { src: "/galerias/mocidade/03.jpg", alt: "Turma do curso de violão fazendo anotações" },
    { src: "/galerias/mocidade/04.jpg", alt: "Grupo reunido diante de um painel decorado com estrelas e lua" },
  ],
  "cesta-basica": [
    { src: "/galerias/cesta-basica/01.jpg", alt: "Voluntários atrás de dezenas de cestas básicas prontas para entrega" },
    { src: "/galerias/cesta-basica/02.jpg", alt: "Pessoas em fila na calçada da sede da C.E.L.C" },
  ],
  "sopa-fraterna": [
    { src: "/galerias/sopa-fraterna/01.jpg", alt: "Voluntária ao lado de um panelão de sopa" },
    { src: "/galerias/sopa-fraterna/02.jpg", alt: "Voluntária mexendo a sopa no fogão" },
    { src: "/galerias/sopa-fraterna/03.jpg", alt: "Duas voluntárias preparando os alimentos na cozinha" },
    { src: "/galerias/sopa-fraterna/04.jpg", alt: "Mesa comprida com crianças tomando sopa" },
    { src: "/galerias/sopa-fraterna/05.jpg", alt: "Crianças e jovens à mesa durante a refeição" },
  ],
  "natal-sem-fome": [
    { src: "/galerias/natal-sem-fome/01.jpg", alt: "Mesa natalina coberta de presentes" },
    { src: "/galerias/natal-sem-fome/02.jpg", alt: "Voluntários vestidos de Papai Noel recebem a comunidade em frente à sede" },
  ],
  "campanha-do-frio": [
    { src: "/galerias/campanha-do-frio/01.jpg", alt: "Voluntárias separando roupas doadas" },
    { src: "/galerias/campanha-do-frio/02.jpg", alt: "Equipe organizando as doações em uma sala da casa" },
    { src: "/galerias/campanha-do-frio/03.jpg", alt: "Roupas dobradas sobre cadeiras" },
    { src: "/galerias/campanha-do-frio/04.jpg", alt: "Voluntária ao lado de um carro com roupas para entrega" },
  ],
};
