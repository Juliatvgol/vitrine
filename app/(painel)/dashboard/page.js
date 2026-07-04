"use client";

import { useEffect, useState, useMemo } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useAuth } from "@/context/AuthContext";
import StatCard from "@/components/StatCard";
import ProfitChart from "@/components/ProfitChart";
import { formatBRL, labelPagamento } from "@/lib/format";

const MESES = [
  "Jan", "Fev", "Mar", "Abr", "Mai", "Jun",
  "Jul", "Ago", "Set", "Out", "Nov", "Dez",
];

export default function DashboardPage() {
  const { user } = useAuth();
  const [vendas, setVendas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) carregar();
  }, [user]);

  async function carregar() {
    setLoading(true);
    const { data, error } = await supabase
      .from("vendas")
      .select("*")
      .order("data_venda", { ascending: true });
    if (!error) setVendas(data || []);
    setLoading(false);
  }

  const stats = useMemo(() => {
    const vendidas = vendas.filter((v) => v.status === "vendido");
    const totalGasto = vendidas.reduce((s, v) => s + Number(v.valor_gasto), 0);
    const totalVenda = vendidas.reduce((s, v) => s + Number(v.valor_venda), 0);
    const totalLucro = vendidas.reduce((s, v) => s + Number(v.lucro), 0);
    const pendentes = vendas.filter((v) => v.status === "pendente").length;
    return { totalGasto, totalVenda, totalLucro, pendentes, qtd: vendidas.length };
  }, [vendas]);

  const chartData = useMemo(() => {
    const porMes = {};
    vendas
      .filter((v) => v.status === "vendido" && v.data_venda)
      .forEach((v) => {
        const d = new Date(v.data_venda + "T00:00:00");
        const key = `${d.getFullYear()}-${d.getMonth()}`;
        if (!porMes[key]) {
          porMes[key] = { label: `${MESES[d.getMonth()]}/${String(d.getFullYear()).slice(2)}`, lucro: 0, ts: d.getTime() };
        }
        porMes[key].lucro += Number(v.lucro);
      });
    return Object.values(porMes).sort((a, b) => a.ts - b.ts);
  }, [vendas]);

  const porPagamento = useMemo(() => {
    const map = {};
    vendas
      .filter((v) => v.status === "vendido")
      .forEach((v) => {
        map[v.forma_pagamento] = (map[v.forma_pagamento] || 0) + Number(v.valor_venda);
      });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [vendas]);

  const lojaNome = user?.user_metadata?.loja_nome || "sua loja";

  return (
    <div className="p-6 sm:p-10 max-w-6xl mx-auto">
      <div className="mb-8">
        <p className="text-muted text-xs tracking-wide mb-1">VISÃO GERAL</p>
        <h1 className="font-display text-3xl text-ink">
          Como {lojaNome} está indo
        </h1>
      </div>

      {loading ? (
        <p className="text-muted text-sm">Carregando indicadores…</p>
      ) : (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatCard label="Lucro total" value={formatBRL(stats.totalLucro)} tone="primary" sub={`${stats.qtd} vendas concluídas`} />
            <StatCard label="Receita em vendas" value={formatBRL(stats.totalVenda)} />
            <StatCard label="Total gasto" value={formatBRL(stats.totalGasto)} />
            <StatCard label="Pedidos pendentes" value={stats.pendentes} sub="ainda não vendidos" />
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-surface border border-line rounded-2xl p-6">
              <h2 className="font-display text-lg mb-4">Lucro por mês</h2>
              <ProfitChart data={chartData} />
            </div>

            <div className="bg-surface border border-line rounded-2xl p-6">
              <h2 className="font-display text-lg mb-4">Por forma de pagamento</h2>
              {porPagamento.length === 0 ? (
                <p className="text-muted text-sm">Sem dados ainda.</p>
              ) : (
                <ul className="space-y-3">
                  {porPagamento.map(([forma, total]) => {
                    const pct = stats.totalVenda ? (total / stats.totalVenda) * 100 : 0;
                    return (
                      <li key={forma}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-ink">{labelPagamento(forma)}</span>
                          <span className="font-mono text-muted">{formatBRL(total)}</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-line overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
