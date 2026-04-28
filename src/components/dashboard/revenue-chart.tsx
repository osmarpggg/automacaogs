"use client";

import { Card } from "@/components/ui/card";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis } from "recharts";

const data = [
  { month: "Jan", value: 4200 },
  { month: "Fev", value: 6300 },
  { month: "Mar", value: 7800 },
  { month: "Abr", value: 9400 },
  { month: "Mai", value: 10900 }
];

export function RevenueChart() {
  return (
    <Card className="h-[340px]">
      <p className="mb-5 text-sm text-slate-400">Faturamento Mensal</p>
      <ResponsiveContainer width="100%" height="88%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#22D3EE" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#22D3EE" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis dataKey="month" stroke="#94A3B8" />
          <Tooltip />
          <Area type="monotone" dataKey="value" stroke="#22D3EE" fill="url(#fill)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  );
}
