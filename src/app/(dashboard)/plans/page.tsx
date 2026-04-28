import { Card } from "@/components/ui/card";

const plans = [
  { name: "Mensal", value: "R$ 29,90", duration: "30 dias", screens: 1 },
  { name: "Trimestral", value: "R$ 79,90", duration: "90 dias", screens: 2 },
  { name: "Anual", value: "R$ 299,90", duration: "365 dias", screens: 4 }
];

export default function PlansPage() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{plans.map((plan) => <Card key={plan.name}><h3 className="text-lg font-semibold">{plan.name}</h3><p className="mt-2 text-2xl text-cyan-300">{plan.value}</p><p className="mt-2 text-sm text-slate-400">Duração: {plan.duration}</p><p className="text-sm text-slate-400">Telas: {plan.screens}</p></Card>)}</div>
  );
}
