/** Dados oficiais da casa. Toda página do site lê daqui, para não haver versões diferentes. */
export const casa = {
  nome: "Casa Espiritualista Luz do Caminho",
  sigla: "C.E.L.C",
  url: "https://www.celc.org.br",
  descricao: "Fé, conhecimento e caridade para o desenvolvimento espiritual e o bem-estar de todos.",
  inauguracaoSede: "04/12/1977",
  lema: { texto: "Trabalho e concórdia a todo custo!", autor: "Anjo Ismael" },
  atendimento: "Domingos, das 15h às 17h",
  endereco: {
    rua: "Rua Araguaia, Quadra 12",
    complemento: "Lotes 1 e 20, Jardim Flamboyant",
    cidade: "Luziânia — GO",
    cep: "72.852-565",
    referencia: "A 800m da UNIDESC",
  },
  whatsapp: { numero: "(61) 98478-5501", link: "https://wa.me/5561984785501" },
  email: "celuzdocaminho.celc@gmail.com",
  mapa: { latitude: -16.1177744, longitude: -47.9630727 },
  doacao: {
    pix: "02.700.334/0001-01",
    banco: "001 — Banco do Brasil",
    agencia: "3411-8",
    conta: "35.820-7",
  },
  redes: {
    instagram: "https://www.instagram.com/celc1977/",
    facebook: "https://www.facebook.com/celc1977",
    youtube: "https://www.youtube.com/channel/UCbv1TqmUg9au-PHnRfDJdyA",
  },
} as const;
