import type { Bloco } from "./tipos";

export interface Noticia {
  slug: string;
  titulo: string;
  resumo: string;
  /** Data de publicação, AAAA-MM-DD. Sem ela, a notícia vai para o fim da lista. */
  data?: string;
  /** Quando o evento acontece, em texto livre. */
  quando?: string;
  cartaz?: string;
  descricaoCartaz?: string;
  blocos: Bloco[];
}

const campos = ["titulo", "resumo", "data", "quando", "cartaz", "descricaoCartaz"] as const;

/** Lê um arquivo de `conteudo/noticias`. Erros citam o arquivo e interrompem o build. */
export function lerNoticia(slug: string, fonte: string): Noticia {
  const falhar = (motivo: string): never => {
    throw new Error(`conteudo/noticias/${slug}.md: ${motivo}`);
  };
  const partes = fonte.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").match(/^---\n([\s\S]*?)\n---(?:\n([\s\S]*))?$/);
  if (!partes) return falhar("o arquivo precisa começar com os dados entre linhas ---");

  const dados: Partial<Record<(typeof campos)[number], string>> = {};
  for (const linha of partes[1].split("\n").filter((item) => item.trim())) {
    const [, chave, valor] = linha.match(/^(\w+):\s*(.*)$/) ?? falhar(`linha inválida: ${linha}`);
    const campo = campos.find((item) => item === chave) ?? falhar(`campo desconhecido: ${chave}`);
    if (valor.trim()) dados[campo] = valor.trim();
  }

  const { titulo, resumo, data, cartaz, descricaoCartaz } = dados;
  if (!titulo || !resumo) return falhar("titulo e resumo são obrigatórios");
  if (data && (!/^\d{4}-\d{2}-\d{2}$/.test(data) || Number.isNaN(Date.parse(data)))) falhar("data deve ser AAAA-MM-DD");
  if (cartaz && !descricaoCartaz) falhar("descreva o cartaz em descricaoCartaz, para quem usa leitor de tela");

  const blocos = (partes[2] ?? "").split(/\n\s*\n/).map((bloco) => bloco.trim()).filter(Boolean).map((bloco): Bloco => {
    const linhas = bloco.split("\n");
    if (linhas.every((linha) => linha.startsWith("- "))) return { tipo: "lista", itens: linhas.map((linha) => linha.slice(2)) };
    if (bloco.startsWith("## ")) return { tipo: "subtitulo", texto: bloco.slice(3) };
    return { tipo: "p", texto: linhas.join(" ") };
  });
  return { ...dados, slug, titulo, resumo, blocos };
}

/** Mais recentes primeiro; sem data, no fim. */
export function ordenarNoticias(noticias: Noticia[]): Noticia[] {
  return [...noticias].sort((a, b) => (b.data ?? "").localeCompare(a.data ?? "") || a.titulo.localeCompare(b.titulo));
}
