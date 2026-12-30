export type Bloco =
  | { tipo: "p"; texto: string }
  | { tipo: "subtitulo"; texto: string }
  | { tipo: "citacao"; texto: string; fonte?: string }
  /** `inicio` continua a contagem quando um parágrafo interrompe a lista. */
  | { tipo: "lista"; itens: string[]; marcador?: "romano" | "letra"; inicio?: number };

export interface Secao {
  id: string;
  titulo: string;
  blocos: Bloco[];
}
