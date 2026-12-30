"use client";
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowDownToLine, ArrowUpFromLine, CheckCircle2, LockKeyhole, LockKeyholeOpen, Minus, Plus, ScanBarcode, Search, ShoppingBag, Trash2, Wallet,
} from "lucide-react";
import { localDate } from "../service";
import { apiDateTime, errorMessage, fromCents, money, parseMoney, toCents } from "../format";
import {
  formaPagamentoLabels, formasPagamento, tipoMovimentoLabels,
  type Caixa, type FormaPagamento, type TipoMovimentoCaixa, type Venda, type VendaInput,
} from "../pdv-types";
import type { Product } from "../types";
import { productService } from "../product-service";
import { caixaService } from "../services/caixa";
import { vendaService } from "../services/vendas";
import { EmptyState, Modal, Notice, PageHeading, useBookstoreData } from "./shared";
import { CaixaResumoView, Diferenca, VendaRecibo, VendasTable, useAction } from "./pdv-shared";
import { SelecionarComprador, compradorIdValido } from "./selecionar-comprador";

const loadCaixaAtual = async () => ({ caixa: await caixaService.atual() });
const normalize = (value: string) => value.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const isOpenDialog = () => Boolean(document.querySelector("dialog[open]"));

/* ═════════════ Página: decide entre "Abrir caixa" e o PDV ═════════════ */

export function CaixaPdvPage() {
  const { data, error, reload } = useBookstoreData(loadCaixaAtual);
  const [fechamento, setFechamento] = useState<Caixa | null>(null);
  const caixa = data?.caixa;

  return <>
    {error && <Notice>{error}</Notice>}
    {!data ? <div className="loading-state" role="status">Verificando o caixa…</div>
      : caixa ? <PdvWorkspace caixa={caixa} onRefresh={reload} onFechado={async (fechado) => { setFechamento(fechado); await reload(); }} />
      : <AbrirCaixa onAberto={reload} />}
    {fechamento && <FechamentoResultadoModal caixa={fechamento} onClose={() => setFechamento(null)} />}
  </>;
}

/* ═════════════ Abrir caixa ═════════════ */

function AbrirCaixa({ onAberto }: { onAberto: () => Promise<void> }) {
  const [valor, setValor] = useState("");
  const [observacao, setObservacao] = useState("");
  const { busy, error, setError, run } = useAction();

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const valorAbertura = parseMoney(valor || "0");
    if (!Number.isFinite(valorAbertura) || valorAbertura < 0) { setError("Informe um fundo de troco igual ou maior que zero."); return; }
    void run(async () => {
      await caixaService.abrir({ valorAbertura: fromCents(toCents(valorAbertura)), ...(observacao.trim() ? { observacao: observacao.trim() } : {}) });
      await onAberto();
    });
  }

  return <>
    <PageHeading eyebrow="PONTO DE VENDA" title="Frente de caixa" description="Abra o caixa para começar a vender." action={<Link className="book-button" href="/livraria/caixas">Histórico de caixas</Link>} />
    <section className="book-panel pdv-open-panel">
      <div className="panel-heading"><div className="cart-heading"><LockKeyholeOpen size={19} /><h2>Abrir caixa</h2></div></div>
      <form className="book-form pdv-open-form" onSubmit={submit}>
        <p className="dialog-copy">Você não tem caixa aberto. Conte o dinheiro que está na gaveta e informe o fundo de troco.</p>
        <label>Fundo de troco (R$) *<input autoFocus type="number" min="0" step="0.01" inputMode="decimal" required value={valor} onChange={(e) => setValor(e.target.value)} placeholder="0,00" disabled={busy} /></label>
        <label>Observação<textarea rows={2} maxLength={255} value={observacao} onChange={(e) => setObservacao(e.target.value)} disabled={busy} /></label>
        {error && <Notice>{error}</Notice>}
        <div className="dialog-actions"><button className="book-button primary" disabled={busy}><LockKeyholeOpen size={16} />{busy ? "Abrindo…" : "Abrir caixa"}</button></div>
      </form>
    </section>
  </>;
}

/* ═════════════ PDV com caixa aberto ═════════════ */

function PdvWorkspace({ caixa, onRefresh, onFechado }: { caixa: Caixa; onRefresh: () => Promise<void>; onFechado: (caixa: Caixa) => Promise<void> }) {
  const [tab, setTab] = useState<"venda" | "resumo">("venda");
  const [movimento, setMovimento] = useState<TipoMovimentoCaixa | null>(null);
  const [fechando, setFechando] = useState(false);
  const loadVendas = useCallback(() => vendaService.list(caixa.id), [caixa.id]);
  const vendas = useBookstoreData(loadVendas);
  const refreshAll = useCallback(async () => { await Promise.all([onRefresh(), vendas.reload()]); }, [onRefresh, vendas]);

  return <>
    <PageHeading
      eyebrow="PONTO DE VENDA"
      title="Frente de caixa"
      description={`Caixa #${caixa.id} · ${caixa.operadorNome} · aberto em ${apiDateTime(caixa.abertoEm)}`}
      action={<div className="pdv-actions">
        <button className="book-button" onClick={() => setMovimento("SUPRIMENTO")}><ArrowDownToLine size={16} /> Suprimento</button>
        <button className="book-button" onClick={() => setMovimento("SANGRIA")}><ArrowUpFromLine size={16} /> Sangria</button>
        <button className="book-button destructive" onClick={() => setFechando(true)}><LockKeyhole size={16} /> Fechar caixa</button>
      </div>}
    />
    <div className="pdv-tabs" role="tablist">
      <button role="tab" aria-selected={tab === "venda"} className={tab === "venda" ? "active" : ""} onClick={() => setTab("venda")}><ShoppingBag size={15} /> Venda</button>
      <button role="tab" aria-selected={tab === "resumo"} className={tab === "resumo" ? "active" : ""} onClick={() => setTab("resumo")}><Wallet size={15} /> Resumo do caixa <span className="count-badge">{caixa.resumo?.quantidadeVendas ?? 0}</span></button>
    </div>

    {/* Os dois painéis ficam montados para o carrinho não se perder ao trocar de aba. */}
    <div hidden={tab !== "venda"}><VendaPanel caixa={caixa} active={tab === "venda"} onVendida={refreshAll} /></div>
    <div hidden={tab !== "resumo"}>
      <CaixaResumoView caixa={caixa} />
      <section className="book-panel pdv-section">
        <div className="panel-heading"><div><h2>Vendas deste caixa</h2><p>Cancelamentos só enquanto o caixa estiver aberto.</p></div><span className="count-badge">{vendas.data?.length ?? 0}</span></div>
        {vendas.error && <Notice>{vendas.error}</Notice>}
        {!vendas.data ? <div className="loading-state">Carregando vendas…</div>
          : <VendasTable vendas={vendas.data} podeCancelar={() => true} onChanged={refreshAll} emptyDescription="Nenhuma venda registrada neste caixa ainda." />}
      </section>
    </div>

    {movimento && <MovimentoModal caixa={caixa} tipo={movimento} onClose={() => setMovimento(null)} onSaved={async () => { setMovimento(null); await onRefresh(); }} />}
    {fechando && <FecharCaixaModal caixa={caixa} onClose={() => setFechando(false)} onFechado={async (fechado) => { setFechando(false); await onFechado(fechado); }} />}
  </>;
}

/* ═════════════ Venda: leitor, busca, carrinho e pagamentos ═════════════ */

interface CartItem { produtoId: string; nome: string; codigoBarras: string; preco: number; estoque: number; quantidade: number }
interface PaymentLine { key: number; forma: FormaPagamento; valor: string }

const firstLine = (): PaymentLine => ({ key: 0, forma: "DINHEIRO", valor: "" });

function VendaPanel({ caixa, active, onVendida }: { caixa: Caixa; active: boolean; onVendida: () => Promise<void> }) {
  const [products, setProducts] = useState<Product[] | null>(null);
  const [productsError, setProductsError] = useState("");
  const [barcode, setBarcode] = useState("");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [lines, setLines] = useState<PaymentLine[]>([firstLine()]);
  const [desconto, setDesconto] = useState("");
  const [compradorId, setCompradorId] = useState("");
  const [observacao, setObservacao] = useState("");
  const [notice, setNotice] = useState("");
  const [vendida, setVendida] = useState<Venda | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const { busy, error, setError, run } = useAction();
  const barcodeRef = useRef<HTMLInputElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const nextKey = useRef(1);

  useEffect(() => {
    let alive = true;
    productService.list()
      .then((rows) => { if (alive) setProducts(rows); })
      .catch((err) => { if (alive) setProductsError(errorMessage(err)); });
    return () => { alive = false; };
  }, []);

  useEffect(() => { if (active) barcodeRef.current?.focus(); }, [active]);

  /* ── Totais em centavos ── */
  const t = useMemo(() => {
    const subtotal = cart.reduce((n, item) => n + toCents(item.preco) * item.quantidade, 0);
    const descontoValue = desconto.trim() ? parseMoney(desconto) : 0;
    const descontoValido = Number.isFinite(descontoValue) && descontoValue >= 0 && toCents(descontoValue) <= subtotal;
    const descontoC = descontoValido ? toCents(descontoValue) : 0;
    const total = subtotal - descontoC;
    const valores = lines.map((line) => (line.valor.trim() ? parseMoney(line.valor) : 0));
    const linhasInvalidas = lines.some((line, i) => line.valor.trim() !== "" && (!Number.isFinite(valores[i]) || valores[i] <= 0));
    const cents = valores.map((v) => (Number.isFinite(v) && v > 0 ? toCents(v) : 0));
    const pago = cents.reduce((a, b) => a + b, 0);
    const dinheiro = lines.reduce((n, line, i) => n + (line.forma === "DINHEIRO" ? cents[i] : 0), 0);
    const troco = Math.max(0, pago - total);
    const temPrazo = lines.some((line, i) => line.forma === "A_PRAZO" && cents[i] > 0);
    return { subtotal, descontoC, descontoValido, total, cents, pago, dinheiro, troco, falta: Math.max(0, total - pago), linhasInvalidas, temPrazo };
  }, [cart, desconto, lines]);

  const problems: string[] = [];
  if (!cart.length) problems.push("Adicione pelo menos um produto.");
  if (!t.descontoValido) problems.push("O desconto deve ficar entre R$ 0,00 e o subtotal.");
  if (t.linhasInvalidas) problems.push("Cada pagamento precisa de um valor maior que zero.");
  if (cart.length && t.falta > 0) problems.push(`Faltam ${money(fromCents(t.falta))} para cobrir o total.`);
  if (t.troco > t.dinheiro) problems.push(`O troco (${money(fromCents(t.troco))}) só pode sair de pagamento em dinheiro: o valor em dinheiro é ${money(fromCents(t.dinheiro))}.`);
  if (t.temPrazo && !compradorIdValido(compradorId)) problems.push("Venda a prazo: informe o comprador.");

  /* ── Carrinho ── */
  function addProduct(product: Product): boolean {
    if (product.validade && product.validade < localDate()) { setNotice(`${product.nome} está vencido (validade ${product.validade.split("-").reverse().join("/")}).`); return false; }
    const atual = cart.find((item) => item.produtoId === product.id)?.quantidade ?? 0;
    if (atual + 1 > product.estoque) {
      setNotice(product.estoque <= 0 ? `${product.nome} está sem estoque.` : `Só há ${product.estoque} unidade(s) de ${product.nome} em estoque.`);
      return false;
    }
    setNotice("");
    setCart((items) => atual
      ? items.map((item) => (item.produtoId === product.id ? { ...item, quantidade: item.quantidade + 1 } : item))
      : [...items, { produtoId: product.id, nome: product.nome, codigoBarras: product.codigoBarras, preco: product.preco, estoque: product.estoque, quantidade: 1 }]);
    return true;
  }

  async function submitBarcode(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const code = barcode.trim();
    setBarcode("");
    barcodeRef.current?.focus();
    if (!code) return;
    if (!/^\d+$/.test(code)) { setNotice(`"${code}" não é um código de barras válido.`); return; }
    // Os códigos vêm como número da API: compara numericamente (ignora zeros à esquerda).
    const match = (rows: Product[] | null) => rows?.find((p) => Number(p.codigoBarras) === Number(code));
    let product = match(products);
    if (!product) {
      // Pode ser um produto cadastrado depois que a tela abriu: recarrega uma vez.
      try { const fresh = await productService.list(); setProducts(fresh); product = match(fresh); } catch { /* mantém a lista atual */ }
    }
    if (!product) { setNotice(`Código de barras ${code} não encontrado.`); return; }
    addProduct(product);
  }

  function setQuantidade(produtoId: string, value: number) {
    const item = cart.find((i) => i.produtoId === produtoId);
    if (!item) return;
    if (!Number.isInteger(value) || value < 1) { setNotice("A quantidade deve ser um número inteiro a partir de 1."); return; }
    if (value > item.estoque) { setNotice(`Só há ${item.estoque} unidade(s) de ${item.nome} em estoque.`); return; }
    setNotice("");
    setCart((items) => items.map((i) => (i.produtoId === produtoId ? { ...i, quantidade: value } : i)));
  }

  const results = useMemo(() => {
    const q = normalize(search.trim());
    if (!q || !products) return [];
    return products.filter((p) => normalize(`${p.nome} ${p.autorNome} ${p.codigoBarras} ${p.isbn}`).includes(q)).slice(0, 8);
  }, [products, search]);

  /* ── Pagamentos ── */
  const updateLine = (key: number, patch: Partial<PaymentLine>) => setLines((ls) => ls.map((l) => (l.key === key ? { ...l, ...patch } : l)));
  const restantePara = (key: number) => {
    const outros = lines.reduce((n, line, i) => n + (line.key === key ? 0 : t.cents[i]), 0);
    return Math.max(0, t.total - outros);
  };

  const reset = useCallback(() => {
    setCart([]); setLines([firstLine()]); setDesconto(""); setCompradorId(""); setObservacao(""); setNotice(""); setError(""); setSearch(""); setBarcode("");
    barcodeRef.current?.focus();
  }, [setError]);

  function finalizar(e?: FormEvent<HTMLFormElement>) {
    e?.preventDefault();
    if (busy || problems.length) return;
    const input: VendaInput = {
      itens: cart.map((item) => ({ produtoId: Number(item.produtoId), quantidade: item.quantidade })),
      pagamentos: lines.flatMap((line, i) => (t.cents[i] > 0 ? [{ formaPagamento: line.forma, valor: fromCents(t.cents[i]) }] : [])),
      ...(t.descontoC > 0 ? { desconto: fromCents(t.descontoC) } : {}),
      ...(compradorIdValido(compradorId) ? { compradorId: compradorIdValido(compradorId) } : {}),
      ...(observacao.trim() ? { observacao: observacao.trim() } : {}),
    };
    void run(async () => {
      const venda = await vendaService.create(input);
      reset();
      setVendida(venda);
      // Estoque mudou: atualiza a lista de produtos em segundo plano.
      productService.list().then(setProducts).catch(() => {});
      await onVendida();
    });
  }

  /* ── Teclas rápidas: F2 finaliza, F3 busca por nome, F4 código, Esc limpa ── */
  const keyHandler = useRef<(e: KeyboardEvent) => void>(() => {});
  useEffect(() => {
    keyHandler.current = (e: KeyboardEvent) => {
      if (!active || isOpenDialog()) return;
      if (e.key === "F2") { e.preventDefault(); formRef.current?.requestSubmit(); }
      else if (e.key === "F3") { e.preventDefault(); searchRef.current?.focus(); }
      else if (e.key === "F4") { e.preventDefault(); barcodeRef.current?.focus(); }
      else if (e.key === "Escape" && cart.length && !busy) { e.preventDefault(); setConfirmClear(true); }
    };
  });
  useEffect(() => {
    const listener = (e: KeyboardEvent) => keyHandler.current(e);
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);

  const count = cart.reduce((n, item) => n + item.quantidade, 0);

  return <>
    {(notice || productsError) && <Notice>{notice || productsError}</Notice>}
    <div className="checkout-grid">
      <div className="checkout-left">
        <section className="book-panel product-picker">
          <div className="panel-heading"><div><h2>Adicionar produtos</h2><p>Leia o código de barras ou busque pelo nome.</p></div><kbd>F4</kbd></div>
          <form className="checkout-search" onSubmit={submitBarcode}>
            <label className="search-box"><ScanBarcode size={20} /><input ref={barcodeRef} autoFocus aria-label="Código de barras" placeholder="Leia ou digite o código de barras e tecle Enter" inputMode="numeric" autoComplete="off" value={barcode} onChange={(e) => setBarcode(e.target.value)} disabled={busy} /></label>
          </form>
          <div className="checkout-search pdv-name-search">
            <label className="search-box"><Search size={18} /><input ref={searchRef} aria-label="Buscar produto por nome" placeholder="Ou busque por nome, autor ou ISBN (F3)" value={search} onChange={(e) => setSearch(e.target.value)} disabled={busy} autoComplete="off" /></label>
          </div>
          {search.trim() && <div className="pdv-results">
            {!products ? <div className="loading-state">Carregando produtos…</div>
              : results.length === 0 ? <EmptyState title="Produto não encontrado" description="Confira o nome digitado." />
              : results.map((p) => <button type="button" key={p.id} className="pdv-result" disabled={busy} onClick={() => { if (addProduct(p)) { setSearch(""); barcodeRef.current?.focus(); } }}>
                <span><strong>{p.nome}</strong><small>{p.autorNome || "Sem autor"} · {p.codigoBarras} · {p.estoque} em estoque</small></span>
                <b>{money(p.preco)}</b><Plus size={15} />
              </button>)}
          </div>}
        </section>

        <section className="book-panel cart-panel">
          <div className="panel-heading">
            <div className="cart-heading"><ShoppingBag size={19} /><h2>Itens da venda</h2><span className="count-badge">{count}</span></div>
            <button className="text-button danger" disabled={!cart.length || busy} onClick={() => setConfirmClear(true)}><Trash2 size={14} /> Limpar venda <kbd>Esc</kbd></button>
          </div>
          {cart.length === 0 ? <EmptyState title="Carrinho vazio" description="Leia um código de barras para começar." /> : <div className="table-scroll"><table className="book-table cart-table">
            <thead><tr><th>Produto</th><th>Valor un.</th><th>Quantidade</th><th>Subtotal</th><th><span className="sr-only">Remover</span></th></tr></thead>
            <tbody>{cart.map((item, index) => <tr key={item.produtoId}>
              <td><div className="cart-product"><span>{String(index + 1).padStart(2, "0")}</span><div><strong>{item.nome}</strong><small>{item.codigoBarras} · {item.estoque} disponíveis</small></div></div></td>
              <td>{money(item.preco)}</td>
              <td><div className="quantity-control">
                <button type="button" aria-label={`Diminuir ${item.nome}`} disabled={item.quantidade <= 1 || busy} onClick={() => setQuantidade(item.produtoId, item.quantidade - 1)}><Minus size={13} /></button>
                <input aria-label={`Quantidade de ${item.nome}`} type="number" min="1" max={item.estoque} value={item.quantidade} disabled={busy} onChange={(e) => setQuantidade(item.produtoId, Number(e.target.value))} />
                <button type="button" aria-label={`Aumentar ${item.nome}`} disabled={item.quantidade >= item.estoque || busy} onClick={() => setQuantidade(item.produtoId, item.quantidade + 1)}><Plus size={13} /></button>
              </div></td>
              <td><strong>{money(fromCents(toCents(item.preco) * item.quantidade))}</strong></td>
              <td><button type="button" className="icon-button danger" aria-label={`Remover ${item.nome}`} disabled={busy} onClick={() => setCart((items) => items.filter((i) => i.produtoId !== item.produtoId))}><Trash2 size={15} /></button></td>
            </tr>)}</tbody>
          </table></div>}
        </section>
        <div className="keyboard-hints">
          <span><kbd>Enter</kbd> Adicionar código</span><span><kbd>F3</kbd> Buscar por nome</span><span><kbd>F4</kbd> Código de barras</span><span><kbd>F2</kbd> Finalizar</span><span><kbd>Esc</kbd> Limpar venda</span>
        </div>
        <p className="checkout-note pdv-note-left">Os preços do carrinho são uma prévia: a venda usa o preço atual de cada produto.</p>
      </div>

      <form ref={formRef} className="checkout-summary" onSubmit={finalizar}>
        <div className="summary-title"><span className="summary-icon"><Wallet size={20} /></span><h2>Pagamento</h2></div>
        <fieldset disabled={busy}>
          <div className="summary-line"><span>Itens</span><strong>{count}</strong></div>
          <div className="summary-line"><span>Subtotal</span><strong>{money(fromCents(t.subtotal))}</strong></div>
          <label className="summary-label pdv-inline-field">Desconto (R$)<input type="number" min="0" step="0.01" inputMode="decimal" value={desconto} onChange={(e) => setDesconto(e.target.value)} placeholder="0,00" aria-invalid={!t.descontoValido || undefined} /></label>
          <div className="grand-total"><span>Total da venda</span><strong aria-live="polite">{money(fromCents(t.total))}</strong></div>

          <div className="pdv-payment-lines">
            {lines.map((line, i) => <div className="pdv-payment-line" key={line.key}>
              <select aria-label={`Forma do pagamento ${i + 1}`} value={line.forma} onChange={(e) => updateLine(line.key, { forma: e.target.value as FormaPagamento })}>
                {formasPagamento.map((forma) => <option key={forma} value={forma}>{formaPagamentoLabels[forma]}</option>)}
              </select>
              <input aria-label={`Valor do pagamento ${i + 1}`} type="number" min="0" step="0.01" inputMode="decimal" value={line.valor} onChange={(e) => updateLine(line.key, { valor: e.target.value })} placeholder={fromCents(restantePara(line.key)).toFixed(2)} />
              <button type="button" className="text-button" title="Preencher com o valor restante" onClick={() => updateLine(line.key, { valor: fromCents(restantePara(line.key)).toFixed(2) })}>Restante</button>
              <button type="button" className="icon-button danger" aria-label={`Remover pagamento ${i + 1}`} disabled={lines.length === 1} onClick={() => setLines((ls) => ls.filter((l) => l.key !== line.key))}><Trash2 size={14} /></button>
            </div>)}
            <button type="button" className="text-button" onClick={() => setLines((ls) => [...ls, { key: nextKey.current++, forma: "PIX", valor: "" }])}><Plus size={13} /> Adicionar forma de pagamento</button>
          </div>

          <div className="summary-line"><span>Pago</span><strong>{money(fromCents(t.pago))}</strong></div>
          <div className="summary-line"><span>Falta</span><strong className={t.falta > 0 ? "pdv-negative" : ""}>{money(fromCents(t.falta))}</strong></div>
          <div className="summary-line"><span>Troco</span><strong className={t.troco > t.dinheiro ? "pdv-negative" : t.troco > 0 ? "pdv-positive" : ""}>{money(fromCents(t.troco))}</strong></div>

          {t.temPrazo && <><div className="summary-divider" /><SelecionarComprador value={compradorId} onChange={setCompradorId} required /></>}
          <label className="summary-label pdv-inline-field">Observação<input maxLength={255} value={observacao} onChange={(e) => setObservacao(e.target.value)} placeholder="Opcional" /></label>

          {cart.length > 0 && problems.length > 0 && <ul className="pdv-problems">{problems.map((p) => <li key={p}>{p}</li>)}</ul>}
          {error && <Notice>{error}</Notice>}
          <button type="submit" className="book-button primary finish-button" disabled={busy || problems.length > 0}><CheckCircle2 size={19} />{busy ? "Registrando…" : "Finalizar venda"}<kbd>F2</kbd></button>
          <p className="checkout-note">Caixa #{caixa.id} · {caixa.operadorNome}</p>
        </fieldset>
      </form>
    </div>

    {vendida && <Modal title={`Venda #${vendida.id} registrada`} description={apiDateTime(vendida.dataVenda)} onClose={() => setVendida(null)}>
      <div className="pdv-highlight">
        <div><span>Total</span><strong>{money(vendida.total)}</strong></div>
        <div className={vendida.troco > 0 ? "troco" : ""}><span>Troco</span><strong>{money(vendida.troco)}</strong></div>
      </div>
      <VendaRecibo venda={vendida} />
      <div className="dialog-actions"><button autoFocus className="book-button primary" onClick={() => setVendida(null)}><Plus size={16} /> Nova venda</button></div>
    </Modal>}
    {confirmClear && <Modal title="Limpar esta venda?" description="Os itens e os pagamentos informados serão descartados." onClose={() => setConfirmClear(false)}>
      <div className="dialog-actions">
        <button className="book-button" onClick={() => setConfirmClear(false)}>Continuar venda</button>
        <button autoFocus className="book-button destructive" onClick={() => { setConfirmClear(false); reset(); }}>Limpar venda</button>
      </div>
    </Modal>}
  </>;
}

/* ═════════════ Sangria / suprimento ═════════════ */

function MovimentoModal({ caixa, tipo, onClose, onSaved }: { caixa: Caixa; tipo: TipoMovimentoCaixa; onClose: () => void; onSaved: () => Promise<void> }) {
  const [valor, setValor] = useState("");
  const [motivo, setMotivo] = useState("");
  const { busy, error, setError, run } = useAction();
  const disponivel = caixa.resumo?.dinheiroEsperado;

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const value = parseMoney(valor);
    if (!Number.isFinite(value) || value <= 0) { setError("Informe um valor maior que zero."); return; }
    if (tipo === "SANGRIA" && disponivel != null && toCents(value) > toCents(disponivel)) { setError(`A sangria não pode passar do dinheiro em caixa (${money(disponivel)}).`); return; }
    void run(async () => {
      await caixaService.movimentar(caixa.id, { tipo, valor: fromCents(toCents(value)), ...(motivo.trim() ? { motivo: motivo.trim() } : {}) });
      await onSaved();
    });
  }

  return <Modal title={tipoMovimentoLabels[tipo]} description={tipo === "SANGRIA" ? "Retirada de dinheiro da gaveta." : "Reforço de dinheiro na gaveta."} onClose={() => { if (!busy) onClose(); }}>
    <form className="book-form" onSubmit={submit}>
      {disponivel != null && <div className="summary-line"><span>Dinheiro esperado em caixa</span><strong>{money(disponivel)}</strong></div>}
      <label>Valor (R$) *<input autoFocus type="number" min="0.01" step="0.01" inputMode="decimal" required value={valor} onChange={(e) => setValor(e.target.value)} disabled={busy} /></label>
      <label>Motivo<input maxLength={255} value={motivo} onChange={(e) => setMotivo(e.target.value)} placeholder={tipo === "SANGRIA" ? "Ex.: depósito no banco" : "Ex.: reforço de troco"} disabled={busy} /></label>
      {error && <Notice>{error}</Notice>}
      <div className="dialog-actions">
        <button type="button" className="book-button" onClick={onClose} disabled={busy}>Cancelar</button>
        <button className="book-button primary" disabled={busy}>{busy ? "Registrando…" : `Registrar ${tipoMovimentoLabels[tipo].toLowerCase()}`}</button>
      </div>
    </form>
  </Modal>;
}

/* ═════════════ Fechamento ═════════════ */

function FecharCaixaModal({ caixa, onClose, onFechado }: { caixa: Caixa; onClose: () => void; onFechado: (caixa: Caixa) => Promise<void> }) {
  const [contado, setContado] = useState("");
  const [observacao, setObservacao] = useState("");
  const { busy, error, setError, run } = useAction();
  const resumo = caixa.resumo;
  const esperado = resumo?.dinheiroEsperado ?? 0;
  const contadoValue = parseMoney(contado);
  const previa = Number.isFinite(contadoValue) ? fromCents(toCents(contadoValue) - toCents(esperado)) : null;

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!Number.isFinite(contadoValue) || contadoValue < 0) { setError("Informe o valor contado na gaveta (zero ou mais)."); return; }
    void run(async () => {
      const fechado = await caixaService.fechar(caixa.id, { valorContado: fromCents(toCents(contadoValue)), ...(observacao.trim() ? { observacao: observacao.trim() } : {}) });
      await onFechado(fechado);
    });
  }

  return <Modal title={`Fechar o caixa #${caixa.id}?`} description="Conte o dinheiro da gaveta e confira com o valor esperado." onClose={() => { if (!busy) onClose(); }}>
    <form className="book-form" onSubmit={submit}>
      {resumo && <div className="pdv-close-summary">
        <div className="summary-line"><span>Vendas</span><strong>{resumo.quantidadeVendas} · {money(resumo.totalVendido)}</strong></div>
        <div className="summary-line"><span>Fundo de troco</span><strong>{money(caixa.valorAbertura)}</strong></div>
        <div className="summary-line"><span>Vendas em dinheiro</span><strong>+ {money(resumo.totalPorFormaPagamento.DINHEIRO ?? 0)}</strong></div>
        <div className="summary-line"><span>Troco entregue</span><strong>− {money(resumo.trocoTotal)}</strong></div>
        <div className="summary-line"><span>Fiado recebido em dinheiro</span><strong>+ {money(resumo.recebimentosPorFormaPagamento.DINHEIRO ?? 0)}</strong></div>
        <div className="summary-line"><span>Suprimentos</span><strong>+ {money(resumo.totalSuprimentos)}</strong></div>
        <div className="summary-line"><span>Sangrias</span><strong>− {money(resumo.totalSangrias)}</strong></div>
        <div className="receipt-total"><span>Dinheiro esperado</span><strong>{money(esperado)}</strong></div>
      </div>}
      <label>Valor contado na gaveta (R$) *<input autoFocus type="number" min="0" step="0.01" inputMode="decimal" required value={contado} onChange={(e) => setContado(e.target.value)} disabled={busy} /></label>
      {previa != null && <div className="summary-line"><span>Diferença prevista</span><strong><Diferenca value={previa} /></strong></div>}
      <label>Observação<textarea rows={2} maxLength={255} value={observacao} onChange={(e) => setObservacao(e.target.value)} disabled={busy} /></label>
      {error && <Notice>{error}</Notice>}
      <div className="dialog-actions">
        <button type="button" className="book-button" onClick={onClose} disabled={busy}>Voltar</button>
        <button className="book-button destructive" disabled={busy}><LockKeyhole size={15} />{busy ? "Fechando…" : "Fechar caixa"}</button>
      </div>
    </form>
  </Modal>;
}

function FechamentoResultadoModal({ caixa, onClose }: { caixa: Caixa; onClose: () => void }) {
  return <Modal title={`Caixa #${caixa.id} fechado`} description={apiDateTime(caixa.fechadoEm)} onClose={onClose}>
    <div className="pdv-highlight three">
      <div><span>Esperado</span><strong>{money(caixa.valorEsperado ?? 0)}</strong></div>
      <div><span>Contado</span><strong>{money(caixa.valorContado ?? 0)}</strong></div>
      <div className={(caixa.diferenca ?? 0) < 0 ? "falta" : (caixa.diferenca ?? 0) > 0 ? "troco" : ""}><span>Diferença</span><strong><Diferenca value={caixa.diferenca} /></strong></div>
    </div>
    <div className="dialog-actions">
      <Link className="book-button" href={`/livraria/caixas/${caixa.id}`}>Ver detalhes</Link>
      <button autoFocus className="book-button primary" onClick={onClose}>Concluir</button>
    </div>
  </Modal>;
}
