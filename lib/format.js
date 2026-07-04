export function formatBRL(valor) {
  const n = Number(valor) || 0;
  return n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function formatDate(dateStr) {
  if (!dateStr) return "—";
  const [y, m, d] = dateStr.split("-");
  return `${d}/${m}/${y}`;
}

export const FORMAS_PAGAMENTO = [
  { value: "pix", label: "Pix" },
  { value: "dinheiro", label: "Dinheiro" },
  { value: "cartao_credito", label: "Cartão de crédito" },
  { value: "cartao_debito", label: "Cartão de débito" },
  { value: "boleto", label: "Boleto" },
  { value: "outro", label: "Outro" },
];

export function labelPagamento(value) {
  return FORMAS_PAGAMENTO.find((f) => f.value === value)?.label || value;
}

export const CATEGORIAS = [
  { value: "roupa", label: "Roupa" },
  { value: "perfume", label: "Perfume" },
];
