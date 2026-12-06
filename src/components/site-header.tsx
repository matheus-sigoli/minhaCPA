import Link from "next/link";
import { Logo } from "@/components/logo";
import { getCurrentUser } from "@/lib/auth";
import { signOut } from "@/app/(auth)/actions";

const appNav = [
  { href: "/painel", label: "Painel" },
  { href: "/cursos/cpa", label: "Curso" },
  { href: "/cursos/cpa/revisao", label: "Revisão" },
  { href: "/simulados", label: "Simulados" },
];

const publicNav = [
  { href: "/#trilha", label: "Certificações" },
  { href: "/#modulos", label: "Módulos" },
  { href: "/#prova", label: "A prova" },
  { href: "/#criador", label: "Quem fez" },
];

const linkCls = "rounded-md px-2.5 py-2 text-mute transition-colors hover:text-paper";

export async function SiteHeader() {
  const current = await getCurrentUser();
  const isAdmin = current?.profile?.role === "admin";
  const firstName = current?.profile?.full_name?.split(" ")[0];

  return (
    <header className="sticky top-0 z-40 bg-ink">
      <div className="bg-paper text-ink">
        <div className="mx-auto flex h-8 max-w-[1440px] items-center justify-between px-5 text-[12px] font-medium md:px-8">
          <p>Gratuito · Programa Detalhado ANBIMA 2026</p>
          <nav aria-label="Atalhos" className="hidden items-center gap-4 sm:flex">
            <Link href="/cursos/cpa/revisao" className="hover:underline">Revisão da prova</Link>
            <Link href="/simulados" className="hover:underline">Simulado completo</Link>
            <Link href="/privacidade" className="hover:underline">Privacidade</Link>
          </nav>
        </div>
      </div>
      <div className="mx-auto grid h-16 max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center gap-4 px-5 text-sm md:px-8">
        <nav aria-label="Principal" className="hidden items-center gap-1 md:flex">
          {(current ? appNav : publicNav).map((item) => (
            <Link key={item.href} href={item.href} className={linkCls}>{item.label}</Link>
          ))}
          {isAdmin && <Link href="/admin" className="rounded-md px-2.5 py-2 text-gold hover:text-[#e6c677]">Admin</Link>}
        </nav>
        <div className="col-start-1 md:col-start-2 justify-self-start md:justify-self-center">
          <Logo href={current ? "/painel" : "/"} />
        </div>
        <nav aria-label="Conta" className="col-start-3 flex items-center justify-end gap-1">
          {current ? (
            <>
              <Link href="/conta" className={linkCls}>{firstName || "Conta"}</Link>
              <form action={signOut}>
                <button type="submit" className={linkCls}>Sair</button>
              </form>
            </>
          ) : (
            <>
              <Link href="/entrar" className={linkCls}>Entrar</Link>
              <Link href="/cadastro" className="ml-1 inline-flex h-9 items-center whitespace-nowrap bg-sky px-4 font-medium text-ink transition-colors hover:bg-[#b3e2ff]">Criar conta</Link>
            </>
          )}
        </nav>
      </div>
      {current && (
        <nav aria-label="Principal (celular)" className="flex gap-1 overflow-x-auto px-3 pb-2 text-sm md:hidden">
          {appNav.map((item) => (
            <Link key={item.href} href={item.href} className="whitespace-nowrap rounded-md px-2.5 py-1.5 text-mute hover:text-paper">{item.label}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}
