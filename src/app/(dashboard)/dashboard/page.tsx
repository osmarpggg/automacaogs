import { KpiCard } from "@/components/dashboard/kpi-card";
import { RevenueChart } from "@/components/dashboard/revenue-chart";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Visão Geral</h2>
        <p className="text-sm text-slate-400">Painel executivo com métricas de clientes e receita.</p>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        <KpiCard title="Clientes ativos" value="1.248" hint="+8.2% nos últimos 30 dias" />
        <KpiCard title="Vencendo hoje" value="42" hint="Ação recomendada imediata" />
        <KpiCard title="MRR" value="R$ 78.340" hint="Recorrência mensal atual" />
      </div>
      <RevenueChart />
    </div>
  );
}
