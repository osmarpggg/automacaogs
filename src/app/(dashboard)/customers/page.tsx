import { Card } from "@/components/ui/card";

const headers = ["Cliente", "WhatsApp", "Plano", "Status", "Vencimento", "Ações"];

export default function CustomersPage() {
  return (
    <div className="space-y-5">
      <h2 className="text-2xl font-semibold">Clientes</h2>
      <Card className="overflow-x-auto p-0">
        <table className="min-w-full text-sm">
          <thead className="border-b border-white/10 text-left text-slate-400"><tr>{headers.map((header) => <th key={header} className="px-4 py-3 font-medium">{header}</th>)}</tr></thead>
          <tbody>
            <tr className="border-b border-white/5">
              <td className="px-4 py-3">Cliente Exemplo</td>
              <td className="px-4 py-3">+55 11 90000-0000</td>
              <td className="px-4 py-3">Premium 90 dias</td>
              <td className="px-4 py-3 text-emerald-400">Ativo</td>
              <td className="px-4 py-3">2026-05-26</td>
              <td className="px-4 py-3"><button className="rounded-lg bg-cyan-500 px-3 py-1 text-xs font-medium text-slate-950">Renovar Agora</button></td>
            </tr>
          </tbody>
        </table>
      </Card>
    </div>
  );
}
