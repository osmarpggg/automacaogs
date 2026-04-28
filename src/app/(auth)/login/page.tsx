import { Card } from "@/components/ui/card";

export default function LoginPage() {
  return (
    <main className="grid min-h-screen place-items-center p-4">
      <Card className="w-full max-w-md">
        <h1 className="text-2xl font-semibold">Entrar na Plataforma</h1>
        <form className="mt-6 space-y-3">
          <input className="w-full rounded-xl border border-white/10 bg-slate-900/60 p-3" placeholder="E-mail" type="email" />
          <input className="w-full rounded-xl border border-white/10 bg-slate-900/60 p-3" placeholder="Senha" type="password" />
          <button className="w-full rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 py-3 font-medium text-slate-950">Acessar</button>
        </form>
      </Card>
    </main>
  );
}
