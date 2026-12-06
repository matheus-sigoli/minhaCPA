import type { Metadata } from "next";
import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { PRIVACY_VERSION, privacyContact } from "@/lib/site";
import { buttonVariants } from "@/components/ui/button";
import { SubmitButton } from "@/components/submit-button";
import { acceptPrivacy } from "../actions";
import { DeleteAccountForm } from "./delete-account-form";

export const metadata: Metadata = { title: "Privacidade e dados" };

const rights = [
  ["Confirmação e acesso", "Saber se tratamos seus dados e ver quais são. Use o botão de download abaixo."],
  ["Correção", "Corrigir dados incompletos ou desatualizados. Seu nome pode ser editado em Perfil."],
  ["Portabilidade", "Receber seus dados em formato estruturado (JSON) para levar a outro serviço."],
  ["Eliminação", "Apagar sua conta e todos os dados ligados a ela, a qualquer momento."],
  ["Informação sobre compartilhamento", "Saber com quem compartilhamos dados. Veja a seção 5 da Política."],
  ["Revisão e oposição", "Questionar um tratamento e pedir revisão. Não tomamos decisões automatizadas sobre você."],
  ["Reclamação à ANPD", "Peticionar à Autoridade Nacional de Proteção de Dados se não for atendido."],
];

export default async function Privacidade() {
  const { user } = await requireUser();
  const supabase = await createClient();
  const { data: p } = await supabase.from("profiles").select("privacy_version, privacy_accepted_at").eq("id", user.id).single();
  const current = p?.privacy_version === PRIVACY_VERSION;

  return (
    <div className="space-y-14">
      <section className="grid gap-8 lg:grid-cols-[1fr_1fr]">
        <div>
          <h2 className="text-lg font-semibold">Política de Privacidade</h2>
          <p className="mt-2 text-sm leading-relaxed text-mute">
            Explica quais dados coletamos, para quê, com quem compartilhamos, por quanto tempo guardamos e como exercer seus direitos.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/privacidade" className={buttonVariants({ variant: "outline", size: "sm" })}>Ler a Política</Link>
            <Link href="/termos" className={buttonVariants({ variant: "ghost", size: "sm" })}>Termos de Uso</Link>
          </div>
        </div>
        <div className="rounded-lg border border-line bg-ink-2 p-5 text-sm">
          {current ? (
            <p>
              Você aceitou a versão <span className="font-mono">{PRIVACY_VERSION}</span> em{" "}
              {new Date(p!.privacy_accepted_at!).toLocaleString("pt-BR", { dateStyle: "long", timeStyle: "short", timeZone: "America/Sao_Paulo" })}.
            </p>
          ) : (
            <>
              <p className="text-[#efe3c2]">
                {p?.privacy_version ? "A Política foi atualizada desde o seu último aceite." : "Ainda não registramos seu aceite da Política de Privacidade."}
              </p>
              <form action={acceptPrivacy} className="mt-4">
                <SubmitButton variant="gold" size="sm" pendingText="Registrando…">Li e aceito a versão {PRIVACY_VERSION}</SubmitButton>
              </form>
            </>
          )}
        </div>
      </section>

      <section>
        <h2 className="mb-1 text-lg font-semibold">Seus direitos pela LGPD</h2>
        <p className="mb-5 text-sm text-mute">Art. 18 da Lei 13.709/2018. Os três primeiros você resolve aqui mesmo, sem precisar pedir.</p>
        <ul className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
          {rights.map(([t, d]) => (
            <li key={t} className="bg-ink-2 p-5">
              <p className="font-medium">{t}</p>
              <p className="mt-1 text-sm leading-relaxed text-mute">{d}</p>
            </li>
          ))}
          <li className="bg-ink-2 p-5">
            <p className="font-medium">Fale com o encarregado</p>
            <p className="mt-1 text-sm leading-relaxed text-mute">
              {privacyContact ? (
                <>Qualquer outro pedido: <a className="text-sky hover:underline" href={`mailto:${privacyContact}`}>{privacyContact}</a>. Respondemos em até 15 dias.</>
              ) : (
                "Os pedidos de acesso, correção, portabilidade e exclusão são atendidos direto nesta página."
              )}
            </p>
          </li>
        </ul>
      </section>

      <section className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-lg border border-line p-6">
          <h2 className="text-lg font-semibold">Baixar meus dados</h2>
          <p className="mt-2 text-sm leading-relaxed text-mute">
            Arquivo JSON com sua conta, perfil, aceite da política, aulas concluídas e todas as tentativas com respostas marcadas.
            O gabarito só aparece para tentativas já entregues.
          </p>
          <a href="/conta/exportar" download className={`${buttonVariants({ variant: "outline" })} mt-5`}>Baixar dados (JSON)</a>
        </div>

        <div className="rounded-lg border border-danger/40 p-6">
          <h2 className="text-lg font-semibold text-danger">Excluir minha conta</h2>
          <p className="mt-2 text-sm leading-relaxed text-mute">
            Apaga de forma definitiva seu login, perfil, progresso nas aulas, simulados e respostas. Não dá para desfazer.
            Se quiser guardar seu histórico, baixe seus dados antes.
          </p>
          <DeleteAccountForm />
        </div>
      </section>
    </div>
  );
}
