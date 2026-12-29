import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { env } from "@/lib/env";

// Robô do banco: uma consulta leve por dia para o Supabase grátis não pausar o projeto
// (ele pausa depois de 7 dias sem atividade). Chamado pelo Cron da Vercel (vercel.json)
// e, de reserva, pelo GitHub Actions (.github/workflows/manter-ativo.yml).
export const dynamic = "force-dynamic";

export async function GET() {
  const supabase = createClient(env.supabaseUrl, env.supabaseAnonKey, { auth: { persistSession: false } });
  const inicio = Date.now();
  const { count, error } = await supabase.from("certifications").select("slug", { count: "exact", head: true });
  return NextResponse.json(
    { ok: !error, certificacoes: count ?? null, ms: Date.now() - inicio, quando: new Date().toISOString() },
    { status: error ? 503 : 200, headers: { "Cache-Control": "no-store" } },
  );
}
