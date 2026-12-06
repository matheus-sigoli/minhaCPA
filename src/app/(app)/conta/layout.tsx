import { requireUser } from "@/lib/auth";
import { AccountNav } from "./account-nav";

export default async function ContaLayout({ children }: { children: React.ReactNode }) {
  const { profile, user } = await requireUser();
  return (
    <div>
      <header className="mb-8">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-mute-2">Conta</p>
        <h1 className="mt-2 font-display text-5xl tracking-tight">{profile?.full_name || "Sua conta"}</h1>
        <p className="mt-2 text-mute">{user.email}</p>
      </header>
      <AccountNav />
      <div className="mt-10">{children}</div>
    </div>
  );
}
