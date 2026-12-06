import Link from "next/link";
import { Logo } from "@/components/logo";
import { getCurrentUser } from "@/lib/auth";
import { signOut } from "@/app/(auth)/actions";
import { buttonVariants } from "@/components/ui/button";

const appNav = [
  { href: "/painel", label: "Painel" },
  { href: "/cursos/cpa", label: "Curso" },
  { href: "/cursos/cpa/revisao", label: "Revisão" },
  { href: "/simulados", label: "Simulados" },
];

export async function SiteHeader() {
  const current = await getCurrentUser();
  const isAdmin = current?.profile?.role === "admin";
  const firstName = current?.profile?.full_name?.split(" ")[0];

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5">
        <Logo href={current ? "/painel" : "/"} />
        {current ? (
          <nav aria-label="Principal" className="flex items-center gap-1 text-sm">
            {appNav.map((item) => (
              <Link key={item.href} href={item.href} className="rounded-md px-3 py-2 text-mute transition-colors hover:text-paper">
                {item.label}
              </Link>
            ))}
            {isAdmin && (
              <Link href="/admin" className="rounded-md px-3 py-2 text-gold transition-colors hover:text-[#e6c677]">
                Admin
              </Link>
            )}
            <span className="mx-2 hidden h-5 w-px bg-line sm:block" aria-hidden />
            <Link href="/conta" className="hidden rounded-md px-2 py-2 text-mute-2 transition-colors hover:text-paper sm:inline">{firstName}</Link>
            <form action={signOut}>
              <button type="submit" className="rounded-md px-3 py-2 text-mute transition-colors hover:text-paper">
                Sair
              </button>
            </form>
          </nav>
        ) : (
          <nav aria-label="Conta" className="flex items-center gap-2 text-sm">
            <Link href="/entrar" className={buttonVariants({ variant: "ghost", size: "sm" })}>Entrar</Link>
            <Link href="/cadastro" className={buttonVariants({ variant: "primary", size: "sm" })}>Criar conta</Link>
          </nav>
        )}
      </div>
    </header>
  );
}
