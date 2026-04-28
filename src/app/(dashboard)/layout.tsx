import { Sidebar } from "@/components/layout/sidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen p-4 lg:pl-72">
      <Sidebar />
      <section className="mx-auto max-w-7xl p-2 lg:p-6">{children}</section>
    </main>
  );
}
