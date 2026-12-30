/** Textos e números da apresentação "Praticando a caridade há 45 anos", publicada pela casa. */
export interface Projeto {
  id: string;
  titulo: string;
  resumo: string;
  publico: string;
  numeros: { valor: string; rotulo: string }[];
  comoAjudar: string[];
  /** Listas longas, mostradas recolhidas. */
  detalhes?: { titulo: string; itens: [nome: string, quantidade: string][] }[];
}

export const projetos: Projeto[] = [
  {
    id: "cesta-basica",
    titulo: "Cesta Básica",
    resumo: "Assistência mediante cadastro, visita e acompanhamento da nossa equipe de voluntários, com entrega mensal de cestas.",
    publico: "Famílias cadastradas e visitadas pela CELC, segundo seu grau de risco social. A maioria dos assistidos são idosos sem aposentadoria, famílias com pessoas com deficiência sem ajuda do governo e famílias com grande número de crianças desnutridas. Atendemos cerca de 20 famílias mensalmente.",
    numeros: [
      { valor: "3 toneladas", rotulo: "de alimentos entregues" },
      { valor: "180", rotulo: "famílias assistidas" },
      { valor: "50", rotulo: "crianças assistidas" },
      { valor: "15", rotulo: "idosos assistidos" },
      { valor: "5", rotulo: "pessoas com deficiência assistidas" },
    ],
    comoAjudar: ["Cestas básicas", "Alimentos não perecíveis", "Leite em pó para crianças"],
  },
  {
    id: "sopa-fraterna",
    titulo: "Sopa Fraterna",
    resumo: "Sopa gratuita, distribuída todos os domingos.",
    publico: "Qualquer pessoa que necessite de alimento, independentemente de raça, credo, condição social, religião ou partido político. Normalmente destinada a crianças, idosos, famílias em situação de risco social e moradores de rua.",
    numeros: [
      { valor: "4,8 mil", rotulo: "refeições servidas" },
      { valor: "400", rotulo: "marmitas para viagem" },
      { valor: "40", rotulo: "crianças por semana" },
      { valor: "30", rotulo: "idosos por semana" },
      { valor: "2", rotulo: "pessoas com deficiência por semana" },
    ],
    comoAjudar: ["Frango", "Alimentos não perecíveis", "Verduras e temperos"],
  },
  {
    id: "natal-sem-fome",
    titulo: "Natal sem Fome",
    resumo: "Distribuição gratuita de alimentos, brinquedos, roupas e donativos para crianças e famílias carentes.",
    publico: "Crianças e famílias carentes do Jardim Flamboyant e dos bairros vizinhos.",
    numeros: [
      { valor: "102", rotulo: "cestas distribuídas no Natal" },
      { valor: "9", rotulo: "bairros atendidos" },
    ],
    comoAjudar: ["Cestas básicas", "Alimentos não perecíveis", "Roupas", "Brinquedos"],
    detalhes: [
      {
        titulo: "O que vai em uma cesta básica",
        itens: [
          ["Açúcar cristal", "2 kg"], ["Arroz longo fino", "5 kg"], ["Café torrado e moído", "500 g"], ["Molho de tomate", "340 g"],
          ["Farinha de mandioca branca tipo 1", "1 kg"], ["Massa para bolo", "400 g"], ["Feijão carioca tipo 1", "1 kg"], ["Flocos de milho", "500 g"],
          ["Goiabada", "300 g"], ["Macarrão espaguete de sêmola", "500 g"], ["Macarrão instantâneo", "85 g"], ["Óleo de soja", "900 ml"],
          ["Biscoito de maisena", "400 g"], ["Tempero alho e sal", "300 g"], ["Milho de pipoca", "500 g"], ["Polvilho doce", "1 kg"],
          ["Fubá de milho", "1 kg"], ["Milho verde em lata", "200 g"],
        ],
      },
      {
        titulo: "Cestas distribuídas por bairro",
        itens: [
          ["Jardim Flamboyant", "33"], ["Santa Rita", "29"], ["Jardim Jóquei Clube", "14"], ["Jardim Central", "11"], ["Cidade Ocidental", "4"],
          ["Jardim Ingá", "4"], ["Jardim América", "3"], ["Jardim Planalto", "2"], ["Jardim Zuleika", "2"],
        ],
      },
    ],
  },
  {
    id: "campanha-do-frio",
    titulo: "Campanha do Frio",
    resumo: "Entrega de agasalhos, cobertores e roupas durante o inverno.",
    publico: "Famílias cadastradas e visitadas pela CELC, segundo seu grau de risco social: idosos sem aposentadoria, famílias com pessoas com deficiência sem ajuda do governo e famílias com grande número de crianças. Atendemos cerca de 40 famílias no inverno.",
    numeros: [
      { valor: "20", rotulo: "cobertores entregues" },
      { valor: "250 kg", rotulo: "de roupas usadas" },
      { valor: "35", rotulo: "famílias assistidas" },
      { valor: "35", rotulo: "crianças assistidas" },
      { valor: "10", rotulo: "idosos assistidos" },
      { valor: "3", rotulo: "pessoas com deficiência assistidas" },
    ],
    comoAjudar: ["Agasalhos, cobertores e roupas", "Cestas básicas", "Alimentos não perecíveis", "Leite em pó para crianças"],
  },
  {
    id: "maezinha-feliz",
    titulo: "Mãezinha Feliz",
    resumo: "Ação da casa contra o aborto, com apoio a mães jovens e a seus recém-nascidos.",
    publico: "Mães jovens carentes, na maioria adolescentes entre 13 e 16 anos, abandonadas pelos parceiros.",
    numeros: [{ valor: "20", rotulo: "recém-nascidos atendidos por ano, em média" }],
    comoAjudar: ["Roupas para bebês", "Leite em pó para crianças", "Agasalhos, cobertores e roupas"],
  },
];
