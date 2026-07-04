"use client";

import { useState, useEffect } from "react";
import { FORMAS_PAGAMENTO, CATEGORIAS } from "@/lib/format";

const emptyForm = {
  produto: "",
  categoria: "roupa",
  valor_gasto: "",
  valor_venda: "",
  forma_pagamento: "pix",
  status: "vendido",
  data_pedido: "",
  data_venda: new Date().toISOString().slice(0, 10),
  observacoes: "",
};

export default function SalesFormModal({ open, onClose, onSave, initial }) {
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (initial) {
      setForm({
        ...emptyForm,
        ...initial,
        valor_gasto: initial.valor_gasto ?? "",
        valor_venda: initial.valor_venda ?? "",
      });
    } else {
      setForm(emptyForm);
    }
  }, [initial, open]);

  if (!open) return null;

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    await onSave({
      ...form,
      valor_gasto: Number(form.valor_gasto) || 0,
      valor_venda: Number(form.valor_venda) || 0,
      data_pedido: form.data_pedido || null,
      data_venda: form.data_venda || null,
    });
    setSaving(false);
  }

  return (
    <div className="fixed inset-0 z-40 flex items-end sm:items-center justify-center bg-ink/40 backdrop-blur-sm p-0 sm:p-6">
      <div className="bg-surface w-full sm:max-w-lg sm:rounded-2xl rounded-t-2xl max-h-[92vh] overflow-y-auto shadow-soft">
        <div className="flex items-center justify-between px-6 py-5 border-b border-line sticky top-0 bg-surface z-10">
          <h2 className="font-display text-xl">
            {initial ? "Editar venda" : "Nova venda"}
          </h2>
          <button
            onClick={onClose}
            className="text-muted hover:text-ink transition text-xl leading-none"
            aria-label="Fechar"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          <div>
            <label className="block text-xs font-medium text-muted mb-1.5">
              PRODUTO
            </label>
            <input
              required
              value={form.produto}
              onChange={(e) => update("produto", e.target.value)}
              placeholder="Ex.: Vestido midi floral"
              className="w-full rounded-lg border border-line px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-muted mb-1.5">
                CATEGORIA
              </label>
              <select
                value={form.categoria}
                onChange={(e) => update("categoria", e.target.value)}
                className="w-full rounded-lg border border-line px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition bg-surface"
              >
                {CATEGORIAS.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-muted mb-1.5">
                STATUS
              </label>
              <select
                value={form.status}
                onChange={(e) => update("status", e.target.value)}
                className="w-full rounded-lg border border-line px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition bg-surface"
              >
                <option value="vendido">Vendido</option>
                <option value="pendente">Pendente</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-muted mb-1.5">
                VALOR GASTO (R$)
              </label>
              <input
                required
                type="number"
                step="0.01"
                min="0"
                value={form.valor_gasto}
                onChange={(e) => update("valor_gasto", e.target.value)}
                placeholder="0,00"
                className="w-full rounded-lg border border-line px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted mb-1.5">
                VALOR DE VENDA (R$)
              </label>
              <input
                required
                type="number"
                step="0.01"
                min="0"
                value={form.valor_venda}
                onChange={(e) => update("valor_venda", e.target.value)}
                placeholder="0,00"
                className="w-full rounded-lg border border-line px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-muted mb-1.5">
              FORMA DE PAGAMENTO
            </label>
            <select
              value={form.forma_pagamento}
              onChange={(e) => update("forma_pagamento", e.target.value)}
              className="w-full rounded-lg border border-line px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition bg-surface"
            >
              {FORMAS_PAGAMENTO.map((f) => (
                <option key={f.value} value={f.value}>
                  {f.label}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-muted mb-1.5">
                DATA DO PEDIDO
              </label>
              <input
                type="date"
                value={form.data_pedido || ""}
                onChange={(e) => update("data_pedido", e.target.value)}
                className="w-full rounded-lg border border-line px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted mb-1.5">
                DATA DA VENDA
              </label>
              <input
                type="date"
                value={form.data_venda || ""}
                onChange={(e) => update("data_venda", e.target.value)}
                className="w-full rounded-lg border border-line px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-muted mb-1.5">
              OBSERVAÇÕES (opcional)
            </label>
            <textarea
              value={form.observacoes || ""}
              onChange={(e) => update("observacoes", e.target.value)}
              rows={2}
              className="w-full rounded-lg border border-line px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition resize-none"
            />
          </div>

          <div className="flex gap-3 pt-2 pb-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-lg border border-line py-2.5 text-sm font-medium text-muted hover:bg-bg transition"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex-1 rounded-lg bg-primary hover:bg-primary-dark text-white py-2.5 text-sm font-medium transition disabled:opacity-60"
            >
              {saving ? "Salvando…" : "Salvar venda"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
