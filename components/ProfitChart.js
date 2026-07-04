"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { formatBRL } from "@/lib/format";

export default function ProfitChart({ data }) {
  if (!data.length) {
    return (
      <div className="h-72 flex items-center justify-center text-muted text-sm">
        Assim que você registrar vendas, o gráfico de lucro aparece aqui.
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
        <defs>
          <linearGradient id="lucroFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D6336C" stopOpacity={0.35} />
            <stop offset="100%" stopColor="#D6336C" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke="#F3D9E4" />
        <XAxis
          dataKey="label"
          tick={{ fontSize: 11, fill: "#8A6478" }}
          axisLine={{ stroke: "#F3D9E4" }}
          tickLine={false}
        />
        <YAxis
          tick={{ fontSize: 11, fill: "#8A6478" }}
          axisLine={false}
          tickLine={false}
          width={70}
          tickFormatter={(v) => formatBRL(v)}
        />
        <Tooltip
          formatter={(value) => formatBRL(value)}
          contentStyle={{
            borderRadius: 10,
            border: "1px solid #F3D9E4",
            fontSize: 12,
          }}
        />
        <Area
          type="monotone"
          dataKey="lucro"
          name="Lucro"
          stroke="#D6336C"
          strokeWidth={2.5}
          fill="url(#lucroFill)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
