import Link from "next/link";
import { BarChart3, CircleDollarSign, FileBarChart2, LayoutDashboard, Settings, Users } from "lucide-react";

const items = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/customers", label: "Clientes", icon: Users },
  { href: "/plans", label: "Planos", icon: BarChart3 },
  { href: "/subscriptions", label: "Assinaturas", icon: CircleDollarSign },
  { href: "/reports", label: "Relatórios", icon: FileBarChart2 },
  { href: "/settings", label: "Configurações", icon: Settings }
];

export function Sidebar() {
  return (
    <aside className="glass fixed left-4 top-4 hidden h-[calc(100vh-2rem)] w-64 rounded-3xl p-4 lg:block">
      <h1 className="mb-8 text-xl font-semibold">IPTV Manager</h1>
      <nav className="space-y-2">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-slate-200 transition hover:bg-white/10">
              <Icon className="h-4 w-4 text-cyan-300" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
