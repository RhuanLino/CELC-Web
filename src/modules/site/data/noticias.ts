import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { lerNoticia, ordenarNoticias, type Noticia } from "../conteudo/noticia-formato";

/** Lido só no build: as páginas de notícias são estáticas. */
export function listarNoticias(): Noticia[] {
  const pasta = path.join(process.cwd(), "conteudo", "noticias");
  const arquivos = readdirSync(pasta).filter((arquivo) => arquivo.endsWith(".md"));
  return ordenarNoticias(arquivos.map((arquivo) => lerNoticia(arquivo.slice(0, -3), readFileSync(path.join(pasta, arquivo), "utf8"))));
}

export function formatarData(data: string): string {
  return new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeZone: "UTC" }).format(new Date(data));
}
