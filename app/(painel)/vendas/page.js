"use client";

import { useEffect, useState, useMemo } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useAuth } from "@/context/AuthContext";
import SalesTable from "@/components/SalesTable";
import SalesFormModal from "@/components/SalesFormModal";
import { CATEGORIAS, FORMAS_PAGAMENTO } from "@/lib/format";

export default function VendasPage() {
  const { user } = useAuth();
  const [vendas, setVendas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [busca, setBusca] = useState("");
  const [filtroCategoria, setFiltroCategoria] = useState("todas");
  const [filtroPagamento, setFiltroPagamento] = useState("todas");

  useEffect(() => {
    if (user) carregar();
  }, [user]);

  async function carregar() {
    setLoading(true);
    const { data, error } = await supabase
      .from("vendas")
      .select("*")
      .order("data_venda", { ascending: false });
    if (!error) setVendas(data || []);
    setLoading(false);
  }

  async function handleSave(form) {
    if (editing) {
      const { error } = await supabase
        .from("vendas")
        .update(form)
        .eq("id", editing.id);
      if (!error) {
        setModalOpen(false);
        setEditing(null);
        carregar();
      }
    } else {
      const { error } = await supabase
        .from("vendas")
        .insert([{ ...form, user_id: user.id }]);
      if (!error) {
        setModalOpen(false);
        carregar();
      }
    }
  }

  async function handleDelete(venda) {
    if (!confirm(`Excluir a venda de "${venda.produto}"?`)) return;
    const { error } = await supabase.from("vendas").delete().eq("id", venda.id);
    if (!error) carregar();
  }

  const vendasFiltradas = useMemo(() => {
    return vendas.filter((v) => {
      if (filtroCategoria !== "todas" && v.categoria !== filtroCategoria) return false;
      if (filtroPagamento !== "todas" && v.forma_pagamento !== filtroPagamento) return false;
      if (busca && !v.produto.toLowerCase().includes(busca.toLowerCase())) return false;
      return true;
    });
  }, [vendas, filtroCategoria, filtroPagamento, busca]);

  return (
    <div className="p-6 sm:p-10 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl text-ink">Vendas</h1>
          <p className="text-muted text-sm mt-1">
            Pedidos, vendas e o lucro de cada peça ou frasco.
          </p>
        </div>
        <button
          onClick={() => {
            setEditing(null);
            setModalOpen(true);
          }}
          className="bg-primary hover:bg-primary-dark text-white text-sm font-medium rounded-lg px-5 py-2.5 shadow-soft transition self-start"
        >
          + Nova venda
        </button>
      </div>

      <div className="flex flex-wrap gap-3 mb-6">
        <input
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Buscar produto…"
          className="rounded-lg border border-line px-3.5 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition min-w-[200px]"
        />
        <select
          value={filtroCategoria}
          onChange={(e) => setFiltroCategoria(e.target.value)}
          className="rounded-lg border border-line px-3.5 py-2 text-sm outline-none bg-surface"
        >
          <option value="todas">Todas as categorias</option>
          {CATEGORIAS.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>
        <select
          value={filtroPagamento}
          onChange={(e) => setFiltroPagamento(e.target.value)}
          className="rounded-lg border border-line px-3.5 py-2 text-sm outline-none bg-surface"
        >
          <option value="todas">Toda forma de pagamento</option>
          {FORMAS_PAGAMENTO.map((f) => (
            <option key={f.value} value={f.value}>
              {f.label}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <p className="text-muted text-sm">Carregando vendas…</p>
      ) : (
        <SalesTable
          vendas={vendasFiltradas}
          onEdit={(v) => {
            setEditing(v);
            setModalOpen(true);
          }}
          onDelete={handleDelete}
        />
      )}

      <SalesFormModal
        open={modalOpen}
        initial={editing}
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
        onSave={handleSave}
      />
    </div>
  );
}
