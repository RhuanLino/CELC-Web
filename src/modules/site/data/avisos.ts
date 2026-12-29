export interface Aviso {
  titulo: string;
  texto?: string;
  /** Primeiro e último dia de exibição, inclusive (AAAA-MM-DD, horário de Brasília). */
  inicio: string;
  fim: string;
  link?: { href: string; label: string };
}

/**
 * Avisos exibidos no topo da home. Fora do período, somem sozinhos.
 *
 * Exemplo:
 * { titulo: "Estamos em recesso", texto: "Retornamos no dia 7.", inicio: "2030-01-01", fim: "2030-01-06" }
 */
export const avisos: Aviso[] = [];

export function avisosAtivos(lista: Aviso[], agora: Date): Aviso[] {
  // "en-CA" formata como AAAA-MM-DD, que pode ser comparado como texto.
  const hoje = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" }).format(agora);
  return lista.filter((aviso) => aviso.inicio <= hoje && hoje <= aviso.fim);
}
