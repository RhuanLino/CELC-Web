import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import test from "node:test";
import ts from "typescript";

async function carregar(arquivo, pasta = "data") {
  const fonte = readFileSync(new URL(`../src/modules/site/${pasta}/${arquivo}`, import.meta.url), "utf8");
  const { outputText } = ts.transpileModule(fonte, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } });
  // Um módulo "data:" não resolve pacotes pelo nome.
  const codigo = outputText.replace('"zod"', JSON.stringify(import.meta.resolve("zod")));
  return import(`data:text/javascript;base64,${Buffer.from(codigo).toString("base64")}`);
}

const { avisosAtivos } = await carregar("avisos.ts");
const { paginas } = await carregar("paginas.ts");

test("aviso aparece do primeiro ao último dia, no horário de Brasília", () => {
  const lista = [{ titulo: "Recesso", inicio: "2030-01-01", fim: "2030-01-06" }];
  const visivel = (instante) => avisosAtivos(lista, new Date(instante)).length === 1;
  assert.equal(visivel("2030-01-01T02:59:00Z"), false); // 31/12, 23h59
  assert.equal(visivel("2030-01-01T03:00:00Z"), true); // 01/01, 0h
  assert.equal(visivel("2030-01-07T02:59:00Z"), true); // 06/01, 23h59
  assert.equal(visivel("2030-01-07T03:00:00Z"), false); // 07/01, 0h
});

test("toda página do menu tem rota e endereço único", () => {
  assert.equal(new Set(paginas.map((pagina) => pagina.href)).size, paginas.length);
  for (const { href } of paginas) {
    const base = new URL("../src/app/(site)", import.meta.url).href;
    const direta = new URL(`${base}${href}/page.tsx`);
    const dinamica = new URL(`${base}${href.slice(0, href.lastIndexOf("/"))}/[slug]/page.tsx`);
    assert.ok(existsSync(direta) || (href.lastIndexOf("/") > 0 && existsSync(dinamica)), `sem rota: ${href}`);
  }
});

test("página pronta tem conteúdo próprio; as demais mostram o aviso", () => {
  for (const { href, pronta } of paginas) {
    const arquivo = new URL(`${new URL("../src/app/(site)", import.meta.url).href}${href}/page.tsx`);
    const temConteudo = existsSync(arquivo) && !readFileSync(arquivo, "utf8").includes("PaginaProvisoria");
    assert.equal(temConteudo, Boolean(pronta), href);
  }
});

test("estatuto e regulamento da MELC têm todos os artigos, em ordem", async () => {
  const { estatutoSecoes } = await carregar("estatuto.ts", "conteudo");
  const { melcSecoes } = await carregar("melc.ts", "conteudo");
  const artigos = (secoes, padrao) => secoes.flatMap(({ blocos }) => blocos).flatMap(({ texto = "" }) => texto.match(padrao)?.[1] ?? []).map(Number);
  const ate = (total) => Array.from({ length: total }, (_, indice) => indice + 1);
  assert.equal(estatutoSecoes.length, 15);
  assert.deepEqual(artigos(estatutoSecoes, /^Art\. (\d+)/), ate(50));
  assert.deepEqual(artigos(melcSecoes, /^Artigo (\d+)/), ate(40));
});

test("toda foto de galeria tem arquivo e descrição", async () => {
  const { galerias } = await carregar("galerias.ts");
  for (const { src, alt } of Object.values(galerias).flat()) {
    assert.ok(existsSync(new URL(`../public${src}`, import.meta.url)), src);
    assert.ok(alt, src);
  }
});

test("arquivos de notícias são válidos e o cartaz existe", async () => {
  const { lerNoticia, ordenarNoticias } = await carregar("noticia-formato.ts", "conteudo");
  const pasta = new URL("../conteudo/noticias/", import.meta.url);
  for (const arquivo of readdirSync(pasta).filter((nome) => nome.endsWith(".md"))) {
    assert.match(arquivo, /^[a-z0-9-]+\.md$/);
    const { cartaz } = lerNoticia(arquivo.slice(0, -3), readFileSync(new URL(arquivo, pasta), "utf8"));
    if (cartaz) assert.ok(existsSync(new URL(`../public${cartaz}`, import.meta.url)), cartaz);
  }

  const noticia = lerNoticia("a", "---\r\ntitulo: Festa: 2030\r\nresumo: R\r\ndata: 2030-01-02\r\n---\r\n\r\nUm\r\ndois\r\n\r\n- x\r\n- y\r\n");
  assert.equal(noticia.titulo, "Festa: 2030");
  assert.deepEqual(noticia.blocos, [{ tipo: "p", texto: "Um dois" }, { tipo: "lista", itens: ["x", "y"] }]);
  assert.throws(() => lerNoticia("b", "---\ntitulo: T\n---\n"), /obrigatórios/);
  assert.throws(() => lerNoticia("c", "---\ntitulo: T\nresumo: R\ndata: 02/01/2030\n---\n"), /AAAA-MM-DD/);
  assert.throws(() => lerNoticia("d", "---\ntitulo: T\nresumo: R\ncartaz: /x.jpg\n---\n"), /descricaoCartaz/);
  const ordem = ordenarNoticias([{ titulo: "sem data" }, { titulo: "velha", data: "2029-01-01" }, { titulo: "nova", data: "2030-01-01" }]);
  assert.deepEqual(ordem.map(({ titulo }) => titulo), ["nova", "velha", "sem data"]);
});

test("formulários exigem o mínimo e validam o que é opcional", async () => {
  const { contatoSchema, pedidoPreceSchema } = await carregar("formularios.ts", ".");
  const contato = { nome: " Ana ", email: " ana@exemplo.com ", mensagem: "Oi" };
  assert.deepEqual(contatoSchema.parse(contato), { nome: "Ana", email: "ana@exemplo.com", mensagem: "Oi" });
  for (const troca of [{ nome: " " }, { email: "" }, { email: "ana@" }, { mensagem: "x".repeat(3001) }]) {
    assert.equal(contatoSchema.safeParse({ ...contato, ...troca }).success, false, JSON.stringify(troca).slice(0, 40));
  }

  const pedido = { nome: "Ana", problema: "Saúde", endereco: "", cidade: "", uf: "", email: "", whatsapp: "", consentimento: true };
  assert.ok(pedidoPreceSchema.safeParse(pedido).success);
  assert.ok(pedidoPreceSchema.safeParse({ ...pedido, uf: "GO", email: "ana@exemplo.com", whatsapp: "+55 (61) 98478-5501" }).success);
  for (const troca of [{ consentimento: false }, { problema: "" }, { uf: "XX" }, { email: "ana" }, { whatsapp: "123" }]) {
    assert.equal(pedidoPreceSchema.safeParse({ ...pedido, ...troca }).success, false, JSON.stringify(troca));
  }
});

test("URL antiga redireciona para uma página que existe", async () => {
  const { redirecionamentos } = await carregar("redirecionamentos.ts", "../..");
  const rotas = new Set([...paginas.map(({ href }) => href), "/livraria", "/tesouraria"]);
  for (const { source, destination } of redirecionamentos) {
    assert.ok(rotas.has(destination.split("#")[0]), `${source} -> ${destination}`);
    assert.ok(!rotas.has(source), `esconde uma página atual: ${source}`);
  }
});
