import type { Metadata } from "next";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { ChangePasswordForm } from "./change-password-form";
import { NameForm } from "./name-form";
import { signOutEverywhere } from "./actions";
import { SubmitButton } from "@/components/submit-button";

export const metadata: Metadata = { title: "Conta" };

const fmt = (d?: string | null) =>
  d ? new Date(d).toLocaleDateString("pt-BR", { dateStyle: "long", timeZone: "America/Sao_Paulo" }) : "–";

export default async function Conta() {
  const { user, profile } = await requireUser();
  const supabase = await createClient();
  const { data: p } = await supabase.from("profiles").select("created_at").eq("id", user.id).single();

  return (
    <div className="grid gap-14 lg:grid-cols-2">
      <section>
        <h2 className="mb-5 text-lg font-semibold">Dados do perfil</h2>
        <NameForm defaultName={profile?.full_name ?? ""} />
        <dl className="mt-8 divide-y divide-line border-y border-line text-sm">
          <div className="flex justify-between gap-4 py-3"><dt className="text-mute">E-mail</dt><dd>{user.email}</dd></div>
          <div className="flex justify-between gap-4 py-3"><dt className="text-mute">Membro desde</dt><dd>{fmt(p?.created_at)}</dd></div>
          <div className="flex justify-between gap-4 py-3"><dt className="text-mute">Último acesso</dt><dd>{fmt(user.last_sign_in_at)}</dd></div>
          <div className="flex justify-between gap-4 py-3"><dt className="text-mute">Tipo de conta</dt><dd>{profile?.role === "admin" ? "Administrador" : "Aluno"}</dd></div>
        </dl>
        <p className="mt-3 text-xs text-mute-2">Para trocar o e-mail, fale com o suporte pelo canal indicado em Privacidade e dados.</p>
      </section>

      <section>
        <h2 className="mb-5 text-lg font-semibold">Segurança</h2>
        <ChangePasswordForm />
        <div className="mt-10 rounded-lg border border-line p-5">
          <h3 className="font-medium">Sair de todos os dispositivos</h3>
          <p className="mt-1 text-sm text-mute">Encerra a sessão neste e em qualquer outro aparelho onde você esteja conectado.</p>
          <form action={signOutEverywhere} className="mt-4">
            <SubmitButton variant="outline" size="sm" pendingText="Saindo…">Sair de todos</SubmitButton>
          </form>
        </div>
      </section>
    </div>
  );
}
