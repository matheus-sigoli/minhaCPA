import { requireAdmin } from "@/lib/auth";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Badge } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { getModuleOptions } from "../modules";
import { uuid } from "@/lib/validation";

export default async function Questoes({ searchParams }: { searchParams: Promise<{ modulo?: string; salvo?: string }> }) {
  await requireAdmin();
  const { modulo, salvo } = await searchParams;
  const supabase = await createClient();
  const modules = await getModuleOptions();
  let query = supabase.from("questions").select("id, stem, is_published, difficulty, created_at, modules(number, title)").order("created_at", { ascending: false }).limit(300);
  if (modulo && uuid.safeParse(modulo).success) query = query.eq("module_id", modulo);
  const { data } = await query;

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-display text-4xl tracking-tight">Questões</h1>
        <Link href="/admin/questoes/nova" className={buttonVariants()}>Nova questão</Link>
      </div>
      {salvo && <p role="status" className="mb-4 text-sm text-ok">Questão salva.</p>}
      <form className="mb-6 flex items-center gap-2 text-sm">
        <label htmlFor="modulo" className="text-mute">Módulo</label>
        <select id="modulo" name="modulo" defaultValue={modulo ?? ""} className="h-9 rounded-md border border-line-2 bg-ink-2 px-2">
          <option value="">Todos</option>
          {modules.map((m) => <option key={m.id} value={m.id}>{m.cert} · M{m.number} {m.title}</option>)}
        </select>
        <button className={buttonVariants({ variant: "outline", size: "sm" })}>Filtrar</button>
      </form>
      <div className="overflow-x-auto rounded-lg border border-line">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-line bg-ink-2 text-mute">
            <tr><th className="px-4 py-3 font-medium">Mód.</th><th className="px-4 py-3 font-medium">Enunciado</th><th className="px-4 py-3 font-medium">Nível</th><th className="px-4 py-3 font-medium">Status</th></tr>
          </thead>
          <tbody className="divide-y divide-line">
            {(data ?? []).map((q) => (
              <tr key={q.id} className="hover:bg-ink-2">
                <td className="px-4 py-3 font-mono text-xs text-mute-2">M{(q.modules as unknown as { number: number }).number}</td>
                <td className="max-w-xl px-4 py-3"><Link href={`/admin/questoes/${q.id}`} className="line-clamp-2 hover:text-sky">{q.stem}</Link></td>
                <td className="px-4 py-3 font-mono text-xs text-mute">{"●".repeat(q.difficulty)}</td>
                <td className="px-4 py-3">{q.is_published ? <Badge tone="sky">Publicada</Badge> : <Badge>Rascunho</Badge>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
