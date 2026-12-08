"use client";
import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { Eye, HandCoins } from "lucide-react";
import { apiDateTime, errorMessage, fromCents, money, parseMoney, toCents } from "../format";
import {
  formaPagamentoLabels, formasRecebimento,
  type Caixa, type Debito, type FormaRecebimento, type StatusDebito,
} from "../pdv-types";
import { caixaService } from "../services/caixa";
import { debitoService } from "../services/debitos";
import { EmptyState, Metric, Modal, Notice, PageHeading, useBookstoreData } from "./shared";
import { DebitoStatus, useAction } from "./pdv-shared";
import { compradorIdValido } from "./selecionar-comprador";

type FiltroStatus = "ABERTOS" | StatusDebito | "TODOS";
const statusPorFiltro: Record<FiltroStatus, StatusDebito[] | undefined> = {
  ABERTOS: ["PENDENTE", "PARCIAL"],
  PENDENTE: ["PENDENTE"],
  PARCIAL: ["PARCIAL"],
  PAGO: ["PAGO"],
  TODOS: undefined,
};

/* ═════════════ Lista de débitos a prazo ═════════════ */

export function DebitosPage() {
  const [filtro, setFiltro] = useState<FiltroStatus>("ABERTOS");
  const [comprador, setComprador] = useState("");
  const [detalhe, setDetalhe] = useState<Debito | null>(null);
  const compradorId = compradorIdValido(comprador);
  const loadDebitos = useCallback(() => {
    const statuses = statusPorFiltro[filtro];
    return statuses ? debitoService.listByStatus(statuses, compradorId) : debitoService.list({ compradorId });
  }, [filtro, compradorId]);
  const { data, error, reload } = useBookstoreData(loadDebitos);
  const rows = data ?? [];
  const saldo = fromCents(rows.reduce((n, d) => n + toCents(d.saldo), 0));
  const recebido = fromCents(rows.reduce((n, d) => n + toCents(d.valorPago), 0));

  return <>
    <PageHeading title="Débitos a prazo" description="Vendas fiado: acompanhe saldos e registre os recebimentos." />
    <div className="metric-grid three">
      <Metric label="Saldo a receber" value={money(saldo)} note="No filtro atual" icon={<HandCoins size={21} />} warm />
      <Metric label="Débitos" value={String(rows.length).padStart(2, "0")} note="No filtro atual" />
      <Metric label="Já recebido" value={money(recebido)} note="Pagamentos registrados nestes débitos" />
    </div>
    {error && <Notice>{error}</Notice>}
    <section className="book-panel">
      <div className="panel-heading"><div><h2>Débitos</h2><p>Abra um débito para ver o histórico e receber pagamentos.</p></div><span className="count-badge">{rows.length} débitos</span></div>
      <div className="table-toolbar">
        <select aria-label="Filtrar por status" value={filtro} onChange={(e) => setFiltro(e.target.value as FiltroStatus)}>
          <option value="ABERTOS">Em aberto (pendente + parcial)</option>
          <option value="PENDENTE">Pendentes</option>
          <option value="PARCIAL">Parciais</option>
          <option value="PAGO">Pagos</option>
          <option value="TODOS">Todos</option>
        </select>
        <input className="pdv-id-filter" aria-label="Filtrar por ID do comprador" inputMode="numeric" placeholder="ID do comprador" value={comprador} onChange={(e) => setComprador(e.target.value.replace(/\D/g, ""))} />
      </div>
      {!data ? <div className="loading-state" role="status">Carregando débitos…</div>
        : rows.length === 0 ? <EmptyState title="Nenhum débito encontrado" description="Altere os filtros para ver outros débitos." />
        : <div className="table-scroll"><table className="book-table">
          <thead><tr><th>Débito</th><th>Comprador</th><th>Venda</th><th>Total</th><th>Pago</th><th>Saldo</th><th>Status</th><th><span className="sr-only">Detalhes</span></th></tr></thead>
          <tbody>{rows.map((d) => <tr key={d.id}>
            <td><strong>#{d.id}</strong><small className="cell-secondary">{apiDateTime(d.criadoEm)}</small></td>
            <td>{d.compradorNome}<small className="cell-secondary">ID {d.compradorId}</small></td>
            <td>#{d.vendaId}<small className="cell-secondary">{d.vendedorNome}</small></td>
            <td>{money(d.valorTotal)}</td>
            <td>{money(d.valorPago)}</td>
            <td><strong>{money(d.saldo)}</strong></td>
            <td><DebitoStatus status={d.status} /></td>
            <td><button className="icon-button" aria-label={`Detalhes do débito ${d.id}`} onClick={() => setDetalhe(d)}><Eye size={17} /></button></td>
          </tr>)}</tbody>
        </table></div>}
    </section>
    {detalhe && <DebitoDetalheModal debito={detalhe} onClose={() => setDetalhe(null)} onPago={reload} />}
  </>;
}

/* ═════════════ Detalhe + receber pagamento ═════════════ */

function DebitoDetalheModal({ debito: inicial, onClose, onPago }: { debito: Debito; onClose: () => void; onPago: () => Promise<void> }) {
  const [debito, setDebito] = useState(inicial);
  const [error, setError] = useState("");
  const [recebendo, setRecebendo] = useState(false);
  useEffect(() => {
    let active = true;
    debitoService.getById(inicial.id)
      .then((value) => { if (active) setDebito(value); })
      .catch((err) => { if (active) setError(errorMessage(err)); });
    return () => { active = false; };
  }, [inicial.id]);
  const pagamentos = debito.pagamentos;

  if (recebendo) {
    return <ReceberPagamentoModal debito={debito} onClose={() => setRecebendo(false)} onPago={async (atualizado) => { setDebito(atualizado); setRecebendo(false); await onPago(); }} />;
  }

  return <Modal title={`Débito #${debito.id}`} description={`${debito.compradorNome} · venda #${debito.vendaId} · ${apiDateTime(debito.criadoEm)}`} onClose={onClose}>
    {error && <Notice>{error}</Notice>}
    <div className="pdv-highlight three">
      <div><span>Total</span><strong>{money(debito.valorTotal)}</strong></div>
      <div><span>Pago</span><strong>{money(debito.valorPago)}</strong></div>
      <div className={debito.saldo > 0 ? "falta" : "troco"}><span>Saldo</span><strong>{money(debito.saldo)}</strong></div>
    </div>
    <div className="summary-line"><span>Status</span><strong><DebitoStatus status={debito.status} /></strong></div>
    <div className="summary-line"><span>Vendedor</span><strong>{debito.vendedorNome}</strong></div>
    {debito.dataPagamento && <div className="summary-line"><span>Quitado em</span><strong>{apiDateTime(debito.dataPagamento)}</strong></div>}
    {debito.observacao && <p className="dialog-copy">{debito.observacao}</p>}

    <h3 className="pdv-subtitle">Pagamentos</h3>
    {!pagamentos ? <div className="loading-state">Carregando pagamentos…</div>
      : pagamentos.length === 0 ? <p className="dialog-copy">Nenhum pagamento registrado ainda.</p>
      : <div className="table-scroll"><table className="book-table">
        <thead><tr><th>Data</th><th>Forma</th><th>Valor</th><th>Caixa</th><th>Operador</th></tr></thead>
        <tbody>{pagamentos.map((p) => <tr key={p.id}>
          <td>{apiDateTime(p.criadoEm)}{p.observacao && <small className="cell-secondary">{p.observacao}</small>}</td>
          <td>{formaPagamentoLabels[p.formaPagamento]}</td>
          <td><strong>{money(p.valor)}</strong></td>
          <td>#{p.caixaId}</td>
          <td>{p.operadorNome}</td>
        </tr>)}</tbody>
      </table></div>}

    <div className="dialog-actions">
      <button className="book-button" onClick={onClose}>Fechar</button>
      {debito.status !== "PAGO" && <button className="book-button primary" onClick={() => setRecebendo(true)}><HandCoins size={16} /> Receber pagamento</button>}
    </div>
  </Modal>;
}

function ReceberPagamentoModal({ debito, onClose, onPago }: { debito: Debito; onClose: () => void; onPago: (debito: Debito) => Promise<void> }) {
  const [caixa, setCaixa] = useState<Caixa | null | undefined>(undefined);
  const [caixaError, setCaixaError] = useState("");
  const [forma, setForma] = useState<FormaRecebimento>("DINHEIRO");
  const [valor, setValor] = useState("");
  const [observacao, setObservacao] = useState("");
  const { busy, error, setError, run } = useAction();

  // Receber exige caixa aberto do operador: confere antes de mostrar o formulário.
  useEffect(() => {
    let active = true;
    caixaService.atual()
      .then((value) => { if (active) setCaixa(value); })
      .catch((err) => { if (active) setCaixaError(errorMessage(err)); });
    return () => { active = false; };
  }, []);

  const valorNum = useMemo(() => parseMoney(valor), [valor]);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!Number.isFinite(valorNum) || valorNum <= 0) { setError("Informe um valor maior que zero."); return; }
    if (toCents(valorNum) > toCents(debito.saldo)) { setError(`O valor não pode passar do saldo (${money(debito.saldo)}). Não há troco no recebimento.`); return; }
    void run(async () => {
      const atualizado = await debitoService.pagar(debito.id, { formaPagamento: forma, valor: fromCents(toCents(valorNum)), ...(observacao.trim() ? { observacao: observacao.trim() } : {}) });
      await onPago(atualizado);
    });
  }

  return <Modal title="Receber pagamento" description={`Débito #${debito.id} · ${debito.compradorNome} · saldo ${money(debito.saldo)}`} onClose={() => { if (!busy) onClose(); }}>
    {caixaError && <Notice>{caixaError}</Notice>}
    {caixa === undefined && !caixaError && <div className="loading-state" role="status">Verificando o caixa…</div>}
    {caixa === null && <>
      <Notice>Você não tem caixa aberto. Abra o caixa para registrar recebimentos.</Notice>
      <div className="dialog-actions">
        <button className="book-button" onClick={onClose}>Voltar</button>
        <Link className="book-button primary" href="/livraria/caixa">Abrir caixa</Link>
      </div>
    </>}
    {caixa && <form className="book-form" onSubmit={submit}>
      <p className="dialog-copy">O recebimento entra no caixa #{caixa.id} ({caixa.operadorNome}).</p>
      <label>Forma de pagamento *<select value={forma} onChange={(e) => setForma(e.target.value as FormaRecebimento)} disabled={busy}>
        {formasRecebimento.map((f) => <option key={f} value={f}>{formaPagamentoLabels[f]}</option>)}
      </select></label>
      <div className="pdv-value-row">
        <label>Valor (R$) *<input autoFocus type="number" min="0.01" max={debito.saldo} step="0.01" inputMode="decimal" required value={valor} onChange={(e) => setValor(e.target.value)} disabled={busy} /></label>
        <button type="button" className="book-button" onClick={() => setValor(debito.saldo.toFixed(2))} disabled={busy}>Quitar saldo</button>
      </div>
      <label>Observação<input maxLength={255} value={observacao} onChange={(e) => setObservacao(e.target.value)} disabled={busy} /></label>
      {error && <Notice>{error}</Notice>}
      <div className="dialog-actions">
        <button type="button" className="book-button" onClick={onClose} disabled={busy}>Voltar</button>
        <button className="book-button primary" disabled={busy}>{busy ? "Registrando…" : "Registrar pagamento"}</button>
      </div>
    </form>}
  </Modal>;
}
