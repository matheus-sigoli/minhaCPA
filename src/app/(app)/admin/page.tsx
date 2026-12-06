import { requireAdmin } from "@/lib/auth";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = { title: "Admin" };

export default async function AdminHome() {
  await requireAdmin();
  const supabase = await createClient();
  const since = new Date(Date.now() - 30 * 864e5).toISOString();
  const [students, lessons, questions, attempts, passed] = await Promise.all([
    supabase.from("profiles").select("id", { count: "exact", head: true }),
    supabase.from("lessons").select("id", { count: "exact", head: true }),
    supabase.from("questions").select("id", { count: "exact", head: true }).eq("is_published", true),
    supabase.from("attempts").select("id", { count: "exact", head: true }).gte("started_at", since),
    supabase.from("attempts").select("id", { count: "exact", head: true }).eq("mode", "simulado").eq("passed", true).gte("started_at", since),
  ]);
  const stats = [
    ["Alunos", students.count],
    ["Aulas", lessons.count],
    ["Questões publicadas", questions.count],
    ["Tentativas (30 dias)", attempts.count],
    ["Simulados aprovados (30 dias)", passed.count],
  ] as const;
  return (
    <div>
      <h1 className="mb-8 font-display text-4xl tracking-tight">Visão geral</h1>
      <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
        {stats.map(([k, v]) => (
          <Card key={k} className="rounded-none border-0 p-6">
            <p className="text-sm text-mute">{k}</p>
            <p className="mt-2 font-display text-4xl tabular-nums">{v ?? 0}</p>
          </Card>
        ))}
      </div>
      <p className="mt-6 text-sm text-mute-2">
        Promover alguém a admin é feito só no banco (SQL Editor do Supabase), nunca pela interface. Veja o README.
      </p>
    </div>
  );
}
