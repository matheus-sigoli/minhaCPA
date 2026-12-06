import { requireAdmin } from "@/lib/auth";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Badge } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";

export default async function Aulas({ searchParams }: { searchParams: Promise<{ salvo?: string }> }) {
  await requireAdmin();
  const { salvo } = await searchParams;
  const supabase = await createClient();
  const { data } = await supabase.from("lessons").select("id, code, title, sort, is_published, updated_at, modules(number, certifications(name))");
  type Row = { id: string; code: string; title: string; sort: number; is_published: boolean; modules: { number: number; certifications: { name: string } } };
  const rows = ((data ?? []) as unknown as Row[]).sort((a, b) => a.modules.number - b.modules.number || a.sort - b.sort);
  return (
    <div>
      <div className="mb-6 flex items-end justify-between">
        <h1 className="font-display text-4xl tracking-tight">Aulas</h1>
        <Link href="/admin/aulas/nova" className={buttonVariants()}>Nova aula</Link>
      </div>
      {salvo && <p role="status" className="mb-4 text-sm text-ok">Aula salva.</p>}
      <ul className="divide-y divide-line rounded-lg border border-line">
        {rows.map((l) => (
          <li key={l.id}>
            <Link href={`/admin/aulas/${l.id}`} className="flex items-center gap-4 px-5 py-3.5 hover:bg-ink-2">
              <span className="w-24 font-mono text-xs text-mute-2">{l.modules.certifications.name} M{l.modules.number}</span>
              <span className="w-14 font-mono text-xs text-mute">{l.code}</span>
              <span className="flex-1">{l.title}</span>
              {l.is_published ? <Badge tone="sky">Publicada</Badge> : <Badge>Rascunho</Badge>}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
