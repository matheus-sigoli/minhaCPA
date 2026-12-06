import Link from "next/link";
import { requireAdmin } from "@/lib/auth";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <div>
      <div className="mb-10 flex flex-wrap items-center gap-6 border-b border-line pb-4">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-gold">Admin</p>
        <nav aria-label="Admin" className="flex gap-1 text-sm">
          <Link href="/admin" className="rounded-md px-3 py-1.5 text-mute hover:bg-ink-3 hover:text-paper">Visão geral</Link>
          <Link href="/admin/questoes" className="rounded-md px-3 py-1.5 text-mute hover:bg-ink-3 hover:text-paper">Questões</Link>
          <Link href="/admin/aulas" className="rounded-md px-3 py-1.5 text-mute hover:bg-ink-3 hover:text-paper">Aulas</Link>
        </nav>
      </div>
      {children}
    </div>
  );
}
