"use client";
import { useCallback, useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, Eye, Wallet } from "lucide-react";
import { apiDateTime, money } from "../format";
import { caixaService } from "../services/caixa";
import { vendaService } from "../services/vendas";
import { EmptyState, Metric, Notice, PageHeading, useBookstoreData } from "./shared";
import { CaixaResumoView, CaixaStatus, Diferenca, VendasTable } from "./pdv-shared";

const loadCaixas = () => caixaService.list();

/* ═════════════ Histórico de caixas ═════════════ */

export function CaixasHistoricoPage() {
  const { data, error } = useBookstoreData(loadCaixas);
  const caixas = useMemo(() => [...(data ?? [])].sort((a, b) => b.abertoEm.localeCompare(a.abertoEm)), [data]);

  return <>
    <PageHeading eyebrow="PONTO DE VENDA" title="Histórico de caixas" description="Aberturas, fechamentos e diferenças de cada caixa." action={<Link className="book-button primary" href="/livraria/caixa"><Wallet size={17} /> Frente de caixa</Link>} />
    {error && <Notice>{error}</Notice>}
    <section className="book-panel">
      <div className="panel-heading"><div><h2>Caixas</h2><p>Abra um caixa para ver resumo, movimentos e vendas.</p></div><span className="count-badge">{caixas.length} caixas</span></div>
      {!data ? <div className="loading-state" role="status">Carregando caixas…</div>
        : caixas.length === 0 ? <EmptyState title="Nenhum caixa ainda" description="Os caixas abertos na frente de caixa aparecem aqui." />
        : <div className="table-scroll"><table className="book-table">
          <thead><tr><th>Caixa</th><th>Operador</th><th>Abertura</th><th>Fechamento</th><th>Status</th><th>Esperado</th><th>Contado</th><th>Diferença</th><th><span className="sr-only">Detalhes</span></th></tr></thead>
          <tbody>{caixas.map((caixa) => <tr key={caixa.id}>
            <td><strong>#{caixa.id}</strong><small className="cell-secondary">fundo {money(caixa.valorAbertura)}</small></td>
            <td>{caixa.operadorNome}</td>
            <td>{apiDateTime(caixa.abertoEm)}</td>
            <td>{apiDateTime(caixa.fechadoEm)}</td>
            <td><CaixaStatus status={caixa.status} /></td>
            <td>{caixa.valorEsperado == null ? "—" : money(caixa.valorEsperado)}</td>
            <td>{caixa.valorContado == null ? "—" : money(caixa.valorContado)}</td>
            <td><Diferenca value={caixa.diferenca} /></td>
            <td><Link className="icon-button" href={`/livraria/caixas/${caixa.id}`} aria-label={`Detalhes do caixa ${caixa.id}`}><Eye size={17} /></Link></td>
          </tr>)}</tbody>
        </table></div>}
    </section>
  </>;
}

/* ═════════════ Detalhe de um caixa ═════════════ */

export function CaixaDetalhePage({ id }: { id: string }) {
  const caixaId = Number(id);
  const loadCaixa = useCallback(() => caixaService.getById(id), [id]);
  const loadVendas = useCallback(() => vendaService.list(caixaId), [caixaId]);
  const caixa = useBookstoreData(loadCaixa);
  const vendas = useBookstoreData(loadVendas);
  const data = caixa.data;

  async function refresh() { await Promise.all([caixa.reload(), vendas.reload()]); }

  return <>
    <PageHeading
      eyebrow="HISTÓRICO DE CAIXAS"
      title={`Caixa #${id}`}
      description={data ? `${data.operadorNome} · aberto em ${apiDateTime(data.abertoEm)}${data.fechadoEm ? ` · fechado em ${apiDateTime(data.fechadoEm)}` : ""}` : "Carregando…"}
      action={<Link className="book-button" href="/livraria/caixas"><ArrowLeft size={16} /> Voltar</Link>}
    />
    {caixa.error && <Notice>{caixa.error}</Notice>}
    {data && <>
      <div className="metric-grid four">
        <Metric label="Status" value={data.status === "ABERTO" ? "Aberto" : "Fechado"} note={`Fundo de troco ${money(data.valorAbertura)}`} />
        <Metric label="Esperado" value={data.valorEsperado == null ? "—" : money(data.valorEsperado)} note="Dinheiro esperado no fechamento" />
        <Metric label="Contado" value={data.valorContado == null ? "—" : money(data.valorContado)} note="Informado pelo operador" />
        <Metric label="Diferença" value={data.diferenca == null ? "—" : money(data.diferenca)} note={data.diferenca == null ? "Caixa ainda aberto" : data.diferenca > 0 ? "Sobra" : data.diferenca < 0 ? "Falta" : "Sem diferença"} warm={data.diferenca != null && data.diferenca !== 0} />
      </div>
      {data.observacao && <p className="dialog-copy">Observação: {data.observacao}</p>}
      <CaixaResumoView caixa={data} />
    </>}
    <section className="book-panel pdv-section">
      <div className="panel-heading"><div><h2>Vendas do caixa</h2><p>{data?.status === "ABERTO" ? "O caixa está aberto: vendas finalizadas ainda podem ser canceladas." : "Caixa fechado: as vendas não podem mais ser canceladas."}</p></div><span className="count-badge">{vendas.data?.length ?? 0}</span></div>
      {vendas.error && <Notice>{vendas.error}</Notice>}
      {!vendas.data ? <div className="loading-state">Carregando vendas…</div>
        : <VendasTable vendas={vendas.data} podeCancelar={() => data?.status === "ABERTO"} onChanged={refresh} emptyDescription="Nenhuma venda neste caixa." />}
    </section>
  </>;
}
