"use client";

import { formatBRL, formatDate, labelPagamento } from "@/lib/format";

export default function SalesTable({ vendas, onEdit, onDelete }) {
  if (!vendas.length) {
    return (
      <div className="text-center py-16 px-6 border border-dashed border-line rounded-2xl">
        <p className="font-display text-lg text-ink mb-1">Nenhuma venda por aqui ainda</p>
        <p className="text-muted text-sm">
          Cadastre a primeira venda de roupa ou perfume para começar a acompanhar o lucro.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-muted text-xs border-b border-line">
            <th className="px-4 py-3 font-medium">Produto</th>
            <th className="px-4 py-3 font-medium">Categoria</th>
            <th className="px-4 py-3 font-medium">Gasto</th>
            <th className="px-4 py-3 font-medium">Venda</th>
            <th className="px-4 py-3 font-medium">Lucro</th>
            <th className="px-4 py-3 font-medium">Pagamento</th>
            <th className="px-4 py-3 font-medium">Pedido</th>
            <th className="px-4 py-3 font-medium">Venda (data)</th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 font-medium"></th>
          </tr>
        </thead>
        <tbody>
          {vendas.map((v) => (
            <tr key={v.id} className="border-b border-line last:border-0 hover:bg-bg/60 transition">
              <td className="px-4 py-3 font-medium text-ink whitespace-nowrap">{v.produto}</td>
              <td className="px-4 py-3">
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    v.categoria === "roupa"
                      ? "bg-primary-light text-primary-dark"
                      : "bg-gold/15 text-[#8A6C22]"
                  }`}
                >
                  {v.categoria === "roupa" ? "Roupa" : "Perfume"}
                </span>
              </td>
              <td className="px-4 py-3 font-mono whitespace-nowrap">{formatBRL(v.valor_gasto)}</td>
              <td className="px-4 py-3 font-mono whitespace-nowrap">{formatBRL(v.valor_venda)}</td>
              <td
                className={`px-4 py-3 font-mono whitespace-nowrap font-semibold ${
                  v.lucro >= 0 ? "text-emerald-600" : "text-red-500"
                }`}
              >
                {formatBRL(v.lucro)}
              </td>
              <td className="px-4 py-3 whitespace-nowrap text-muted">
                {labelPagamento(v.forma_pagamento)}
              </td>
              <td className="px-4 py-3 whitespace-nowrap text-muted font-mono text-xs">
                {formatDate(v.data_pedido)}
              </td>
              <td className="px-4 py-3 whitespace-nowrap text-muted font-mono text-xs">
                {formatDate(v.data_venda)}
              </td>
              <td className="px-4 py-3 whitespace-nowrap">
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    v.status === "vendido"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-amber-50 text-amber-700"
                  }`}
                >
                  {v.status === "vendido" ? "Vendido" : "Pendente"}
                </span>
              </td>
              <td className="px-4 py-3 whitespace-nowrap text-right">
                <button
                  onClick={() => onEdit(v)}
                  className="text-xs text-primary hover:underline mr-3"
                >
                  Editar
                </button>
                <button
                  onClick={() => onDelete(v)}
                  className="text-xs text-muted hover:text-red-500 transition"
                >
                  Excluir
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
