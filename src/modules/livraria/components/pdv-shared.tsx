"use client";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Ban, Eye } from "lucide-react";
import { apiDateTime, errorMessage, money } from "../format";
import {
  formaPagamentoLabels,
  formasPagamento,
  statusCaixaLabels,
  statusDebitoLabels,
  statusVendaLabels,
  tipoMovimentoLabels,
  type Caixa,
  type FormaPagamento,
  type StatusCaixa,
  type StatusDebito,
  type StatusVenda,
  type Venda,
} from "../pdv-types";
import { vendaService } from "../services/vendas";
import { EmptyState, Metric, Modal, Notice } from "./shared";

/* ───────────── Estado de ações (evita dupla submissão) ───────────── */

/**
 * Executa uma ação assíncrona uma vez por vez: enquanto `busy`, novas chamadas
 * são ignoradas (o ref cobre cliques duplos antes do re-render).
 */
export function useAction() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const running = useRef(false);

  async function run(action: () => Promise<void>) {
    if (running.current) return;
    running.current = true;
    setBusy(true);
    setError("");
    try {
      await action();
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      running.current = false;
      setBusy(false);
    }
  }

  return { busy, error, setError, run };
}

/* ───────────── Badges de status ───────────── */

type Tone = "ok" | "warn" | "danger" | "neutral";
export function Badge({ tone, children }: { tone: Tone; children: ReactNode }) {
  return <span className={`pdv-badge ${tone}`}><span />{children}</span>;
}
const caixaTone: Record<StatusCaixa, Tone> = { ABERTO: "ok", FECHADO: "neutral" };
const vendaTone: Record<StatusVenda, Tone> = { FINALIZADA: "ok", CANCELADA: "danger" };
const debitoTone: Record<StatusDebito, Tone> = { PENDENTE: "danger", PARCIAL: "warn", PAGO: "ok" };
export const CaixaStatus = ({ status }: { status: StatusCaixa }) => <Badge tone={caixaTone[status]}>{statusCaixaLabels[status]}</Badge>;
export const VendaStatus = ({ status }: { status: StatusVenda }) => <Badge tone={vendaTone[status]}>{statusVendaLabels[status]}</Badge>;
export const DebitoStatus = ({ status }: { status: StatusDebito }) => <Badge tone={debitoTone[status]}>{statusDebitoLabels[status]}</Badge>;

/** Diferença do fechamento: sobra em verde, falta em vermelho. */
export function Diferenca({ value }: { value: number | null }) {
  if (value == null) return <>—</>;
  const tone = value > 0 ? "positive" : value < 0 ? "negative" : "";
  const label = value > 0 ? "sobra" : value < 0 ? "falta" : "sem diferença";
  return <span className={`pdv-diff ${tone}`}>{value > 0 ? "+" : ""}{money(value)} <small>{label}</small></span>;
}

export const formasResumo = (vendas: Venda["pagamentos"]) =>
  [...new Set(vendas.map((p) => formaPagamentoLabels[p.formaPagamento]))].join(" + ") || "—";

/* ───────────── Resumo do caixa ───────────── */

const sum = (record: Partial<Record<FormaPagamento, number>> | undefined, forma: FormaPagamento) => record?.[forma] ?? 0;

export function CaixaResumoView({ caixa }: { caixa: Caixa }) {
  const resumo = caixa.resumo;
  if (!resumo) return <Notice>O resumo deste caixa não está disponível.</Notice>;
  return <div className="pdv-resumo">
    <div className="metric-grid four">
      <Metric label="Total vendido" value={money(resumo.totalVendido)} note={`${resumo.quantidadeVendas} vendas · ${resumo.quantidadeCanceladas} canceladas`} />
      <Metric label="Fiado recebido" value={money(resumo.totalRecebimentosDebitos)} note={`${resumo.recebimentosDebitos.length} recebimentos de débitos`} />
      <Metric label="Suprimentos / sangrias" value={`${money(resumo.totalSuprimentos)} / ${money(resumo.totalSangrias)}`} note={`${resumo.movimentos.length} movimentos no caixa`} />
      <Metric label="Dinheiro esperado em caixa" value={money(resumo.dinheiroEsperado)} note="Abertura + entradas em dinheiro − troco − sangrias" warm />
    </div>

    <section className="book-panel">
      <div className="panel-heading"><div><h2>Por forma de pagamento</h2><p>Vendas e recebimentos de fiado deste caixa.</p></div></div>
      <div className="table-scroll"><table className="book-table">
        <thead><tr><th>Forma</th><th>Vendas</th><th>Fiado recebido</th></tr></thead>
        <tbody>
          {formasPagamento.map((forma) => <tr key={forma}>
            <td>{formaPagamentoLabels[forma]}</td>
            <td>{money(sum(resumo.totalPorFormaPagamento, forma))}</td>
            <td>{forma === "A_PRAZO" ? "—" : money(sum(resumo.recebimentosPorFormaPagamento, forma))}</td>
          </tr>)}
          <tr className="pdv-total-row"><td>Troco entregue</td><td>− {money(resumo.trocoTotal)}</td><td /></tr>
          <tr className="pdv-total-row"><td>Fundo de troco (abertura)</td><td>{money(caixa.valorAbertura)}</td><td /></tr>
        </tbody>
      </table></div>
    </section>

    <section className="book-panel">
      <div className="panel-heading"><div><h2>Sangrias e suprimentos</h2><p>Retiradas e reforços de dinheiro na gaveta.</p></div><span className="count-badge">{resumo.movimentos.length}</span></div>
      {resumo.movimentos.length === 0 ? <EmptyState title="Nenhum movimento" description="Sangrias e suprimentos aparecem aqui." /> : <div className="table-scroll"><table className="book-table">
        <thead><tr><th>Data</th><th>Tipo</th><th>Valor</th><th>Motivo</th><th>Usuário</th></tr></thead>
        <tbody>{resumo.movimentos.map((m) => <tr key={m.id}>
          <td>{apiDateTime(m.criadoEm)}</td>
          <td><Badge tone={m.tipo === "SANGRIA" ? "warn" : "ok"}>{tipoMovimentoLabels[m.tipo]}</Badge></td>
          <td><strong>{m.tipo === "SANGRIA" ? "− " : "+ "}{money(m.valor)}</strong></td>
          <td>{m.motivo || "—"}</td>
          <td>{m.usuarioNome}</td>
        </tr>)}</tbody>
      </table></div>}
    </section>

    <section className="book-panel">
      <div className="panel-heading"><div><h2>Recebimentos de fiado</h2><p>Pagamentos de débitos a prazo registrados neste caixa.</p></div><span className="count-badge">{resumo.recebimentosDebitos.length}</span></div>
      {resumo.recebimentosDebitos.length === 0 ? <EmptyState title="Nenhum recebimento" description="Quitações de fiado feitas neste caixa aparecem aqui." /> : <div className="table-scroll"><table className="book-table">
        <thead><tr><th>Data</th><th>Débito</th><th>Forma</th><th>Valor</th><th>Operador</th><th>Observação</th></tr></thead>
        <tbody>{resumo.recebimentosDebitos.map((p) => <tr key={p.id}>
          <td>{apiDateTime(p.criadoEm)}</td>
          <td>#{p.debitoId}</td>
          <td>{formaPagamentoLabels[p.formaPagamento]}</td>
          <td><strong>{money(p.valor)}</strong></td>
          <td>{p.operadorNome}</td>
          <td>{p.observacao || "—"}</td>
        </tr>)}</tbody>
      </table></div>}
    </section>
  </div>;
}

/* ───────────── Vendas: tabela, detalhe e cancelamento ───────────── */

/**
 * Tabela de vendas com detalhe e cancelamento. `podeCancelar` diz se o caixa da
 * venda ainda está aberto (a API só cancela nesse caso); o status é checado aqui.
 */
export function VendasTable({ vendas, podeCancelar, onChanged, emptyDescription = "As vendas registradas aparecerão aqui." }: {
  vendas: Venda[];
  podeCancelar: (venda: Venda) => boolean;
  onChanged: () => void | Promise<void>;
  emptyDescription?: string;
}) {
  const [detalhe, setDetalhe] = useState<Venda | null>(null);
  const [cancelando, setCancelando] = useState<Venda | null>(null);
  const cancelavel = (venda: Venda) => venda.status === "FINALIZADA" && podeCancelar(venda);

  if (vendas.length === 0) return <EmptyState title="Nenhuma venda encontrada" description={emptyDescription} />;
  return <>
    <div className="table-scroll"><table className="book-table">
      <thead><tr><th>Venda / data</th><th>Operador</th><th>Comprador</th><th>Pagamento</th><th>Total</th><th>Situação</th><th className="align-right">Ações</th></tr></thead>
      <tbody>{vendas.map((venda) => <tr key={venda.id}>
        <td><strong>#{venda.id}</strong><small className="cell-secondary">{apiDateTime(venda.dataVenda)} · caixa #{venda.caixaId}</small></td>
        <td>{venda.operadorNome}</td>
        <td>{venda.compradorNome || "—"}</td>
        <td>{formasResumo(venda.pagamentos)}</td>
        <td><strong>{money(venda.total)}</strong>{venda.desconto > 0 && <small className="cell-secondary">desconto {money(venda.desconto)}</small>}</td>
        <td><VendaStatus status={venda.status} /></td>
        <td><div className="row-actions">
          <button className="icon-button" aria-label={`Detalhes da venda ${venda.id}`} onClick={() => setDetalhe(venda)}><Eye size={17} /></button>
          {cancelavel(venda) && <button className="icon-button danger" aria-label={`Cancelar venda ${venda.id}`} onClick={() => setCancelando(venda)}><Ban size={16} /></button>}
        </div></td>
      </tr>)}</tbody>
    </table></div>
    {detalhe && <VendaDetalheModal venda={detalhe} cancelavel={cancelavel} onClose={() => setDetalhe(null)} onCancelar={(venda) => { setDetalhe(null); setCancelando(venda); }} />}
    {cancelando && <CancelarVendaModal venda={cancelando} onClose={() => setCancelando(null)} onCancelled={async () => { setCancelando(null); await onChanged(); }} />}
  </>;
}

export function VendaDetalheModal({ venda: inicial, cancelavel, onClose, onCancelar }: {
  venda: Venda;
  cancelavel: (venda: Venda) => boolean;
  onClose: () => void;
  onCancelar: (venda: Venda) => void;
}) {
  const [venda, setVenda] = useState(inicial);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    vendaService.getById(inicial.id)
      .then((value) => { if (active) setVenda(value); })
      .catch((err) => { if (active) setError(errorMessage(err)); });
    return () => { active = false; };
  }, [inicial.id]);

  return <Modal title={`Venda #${venda.id}`} description={`${apiDateTime(venda.dataVenda)} · caixa #${venda.caixaId} · ${venda.operadorNome}`} onClose={onClose}>
    {error && <Notice>{error}</Notice>}
    <VendaRecibo venda={venda} />
    <div className="dialog-actions">
      {cancelavel(venda) && <button className="book-button destructive" onClick={() => onCancelar(venda)}><Ban size={15} /> Cancelar venda</button>}
      <button className="book-button primary" onClick={onClose}>Fechar</button>
    </div>
  </Modal>;
}

export function VendaRecibo({ venda }: { venda: Venda }) {
  return <div className="sale-receipt">
    <div className="receipt-customer">
      <small>SITUAÇÃO</small>
      <span><VendaStatus status={venda.status} /></span>
      {venda.compradorNome && <><small>COMPRADOR</small><strong>{venda.compradorNome}</strong></>}
    </div>
    <div className="receipt-items">{venda.itens.map((item) => <div key={item.id}>
      <div><strong>{item.produtoNome}</strong><small>{item.quantidade} × {money(item.precoUnitario)}</small></div>
      <strong>{money(item.subtotal)}</strong>
    </div>)}</div>
    <div className="summary-line"><span>Subtotal</span><strong>{money(venda.subtotal)}</strong></div>
    {venda.desconto > 0 && <div className="summary-line"><span>Desconto</span><strong>− {money(venda.desconto)}</strong></div>}
    <div className="receipt-total"><span>Total</span><strong>{money(venda.total)}</strong></div>
    {venda.pagamentos.map((p) => <div className="summary-line" key={p.id}><span>{formaPagamentoLabels[p.formaPagamento]}</span><strong>{money(p.valor)}</strong></div>)}
    {venda.troco > 0 && <div className="summary-line"><span>Troco</span><strong>{money(venda.troco)}</strong></div>}
    {venda.observacao && <p className="dialog-copy">{venda.observacao}</p>}
  </div>;
}

export function CancelarVendaModal({ venda, onClose, onCancelled }: { venda: Venda; onClose: () => void; onCancelled: (venda: Venda) => void | Promise<void> }) {
  const [motivo, setMotivo] = useState("");
  const { busy, error, run } = useAction();

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void run(async () => {
      const cancelada = await vendaService.cancelar(venda.id, motivo.trim() ? { motivo: motivo.trim() } : {});
      await onCancelled(cancelada);
    });
  }

  return <Modal title={`Cancelar a venda #${venda.id}?`} description={`Total de ${money(venda.total)}. Os itens voltam para o estoque.`} onClose={() => { if (!busy) onClose(); }}>
    <form className="book-form" onSubmit={submit}>
      <label>Motivo do cancelamento<textarea autoFocus rows={3} maxLength={255} value={motivo} onChange={(e) => setMotivo(e.target.value)} placeholder="Ex.: cliente desistiu da compra" disabled={busy} /></label>
      <p className="dialog-copy">Esta ação não pode ser desfeita. Só é possível cancelar enquanto o caixa da venda estiver aberto.</p>
      {error && <Notice>{error}</Notice>}
      <div className="dialog-actions">
        <button type="button" className="book-button" onClick={onClose} disabled={busy}>Voltar</button>
        <button className="book-button destructive" disabled={busy}>{busy ? "Cancelando…" : "Confirmar cancelamento"}</button>
      </div>
    </form>
  </Modal>;
}
