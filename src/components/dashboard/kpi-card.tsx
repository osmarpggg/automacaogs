import { Card } from "@/components/ui/card";

interface KpiCardProps {
  title: string;
  value: string;
  hint: string;
}

export function KpiCard({ title, value, hint }: KpiCardProps) {
  return (
    <Card>
      <p className="text-sm text-slate-400">{title}</p>
      <p className="mt-2 text-3xl font-semibold">{value}</p>
      <p className="mt-2 text-xs text-cyan-300">{hint}</p>
    </Card>
  );
}
