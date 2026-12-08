"use client";
import { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Plus, ReceiptText, Search } from "lucide-react";
import { apiDateTime, fromCents, money, toCents } from "../format";
import type { StatusVenda } from "../pdv-types";
import { caixaService } from "../services/caixa";
import { vendaService } from "../services/vendas";
import { Metric, Notice, PageHeading, useBookstoreData } from "./shared";
import { VendasTable } from "./pdv-shared";

const loadCaixas = () => caixaService.list();
const normalize = (value: string) => value.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** Lista de vendas da API, com filtro por caixa (também via `?caixaId=`). */
export function VendasPage({ caixaIdInicial }: { caixaIdInicial?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const [caixaId, setCaixaId] = useState(caixaIdInicial && /^\d+$/.test(caixaIdInicial) ? caixaIdInicial : "");
  const [status, setStatus] = useState<StatusVenda | "">("");
  const [search, setSearch] = useState("");
  const caixas = useBookstoreData(loadCaixas);
  const loadVendas = useCallback(() => vendaService.list(caixaId ? Number(caixaId) : undefined), [caixaId]);
  const vendas = useBookstoreData(loadVendas);

  const statusDoCaixa = useMemo(() => new Map((caixas.data ?? []).map((c) => [c.id, c.status])), [caixas.data]);
  const rows = useMemo(() => {
    const q = normalize(search.trim());
    return [...(vendas.data ?? [])]
      .filter((v) => !status || v.status === status)
      .filter((v) => !q || normalize(`${v.id} ${v.compradorNome ?? ""} ${v.operadorNome}`).includes(q))
      .sort((a, b) => b.dataVenda.localeCompare(a.dataVenda));
  }, [vendas.data, status, search]);
  const finalizadas = rows.filter((v) => v.status === "FINALIZADA");
  const total = fromCents(finalizadas.reduce((n, v) => n + toCents(v.total), 0));

  function selectCaixa(value: string) {
    setCaixaId(value);
    router.replace(value ? `${pathname}?caixaId=${value}` : pathname, { scroll: false });
  }

  return <>
    <PageHeading title="Vendas" description="Consulte as vendas, seus itens e pagamentos." action={<Link className="book-button primary" href="/livraria/caixa"><Plus size={18} /> Nova venda</Link>} />
    <div className="metric-grid three">
      <Metric label="Vendas finalizadas" value={String(finalizadas.length).padStart(2, "0")} note="No filtro atual" icon={<ReceiptText size={21} />} />
      <Metric label="Total vendido" value={money(total)} note="Soma das vendas finalizadas" />
      <Metric label="Canceladas" value={String(rows.length - finalizadas.length).padStart(2, "0")} note="No filtro atual" warm />
    </div>
    {(vendas.error || caixas.error) && <Notice>{vendas.error || caixas.error}</Notice>}
    <section className="book-panel">
      <div className="panel-heading"><div><h2>Todas as vendas</h2><p>Cancelamento só enquanto o caixa da venda estiver aberto.</p></div><span className="count-badge">{rows.length} vendas</span></div>
      <div className="table-toolbar">
        <label className="search-box"><Search size={18} /><input aria-label="Buscar venda" placeholder="Buscar por número, comprador ou operador…" value={search} onChange={(e) => setSearch(e.target.value)} /></label>
        <select aria-label="Filtrar por caixa" value={caixaId} onChange={(e) => selectCaixa(e.target.value)}>
          <option value="">Todos os caixas</option>
          {caixaId && !statusDoCaixa.has(Number(caixaId)) && <option value={caixaId}>Caixa #{caixaId}</option>}
          {(caixas.data ?? []).map((c) => <option key={c.id} value={c.id}>Caixa #{c.id} · {c.operadorNome} · {apiDateTime(c.abertoEm)}</option>)}
        </select>
        <select aria-label="Filtrar por situação" value={status} onChange={(e) => setStatus(e.target.value as StatusVenda | "")}>
          <option value="">Todas as situações</option>
          <option value="FINALIZADA">Finalizadas</option>
          <option value="CANCELADA">Canceladas</option>
        </select>
      </div>
      {!vendas.data ? <div className="loading-state" role="status">Carregando vendas…</div>
        : <VendasTable vendas={rows} podeCancelar={(v) => statusDoCaixa.get(v.caixaId) === "ABERTO"} onChanged={vendas.reload} emptyDescription="Altere os filtros ou registre uma venda na frente de caixa." />}
    </section>
  </>;
}
