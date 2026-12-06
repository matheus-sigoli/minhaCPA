"use client";
import Link from "next/link";
import { useActionState } from "react";
import { requestPasswordReset, type FormState } from "../actions";
import { AuthShell, FormAlert } from "../auth-shell";
import { Input, Label } from "@/components/ui/input";
import { SubmitButton } from "@/components/submit-button";

export default function Page() {
  const [state, action] = useActionState<FormState, FormData>(requestPasswordReset, {});
  return (
    <AuthShell title="Recuperar senha" subtitle="Enviamos um link para você criar uma nova.">
      {state.ok ? (
        <FormAlert ok={state.ok} />
      ) : (
        <form action={action} className="space-y-5" noValidate>
          <div>
            <Label htmlFor="email">E-mail</Label>
            <Input id="email" name="email" type="email" autoComplete="email" required spellCheck={false} />
          </div>
          <FormAlert error={state.error} />
          <SubmitButton className="w-full" size="lg" pendingText="Enviando…">Enviar link</SubmitButton>
        </form>
      )}
      <p className="mt-6 text-center text-sm text-mute"><Link href="/entrar" className="text-sky hover:underline">Voltar para entrar</Link></p>
    </AuthShell>
  );
}
