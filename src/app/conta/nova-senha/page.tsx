"use client";
import { useActionState } from "react";
import { updatePassword, type FormState } from "@/app/(auth)/actions";
import { AuthShell, FormAlert } from "@/app/(auth)/auth-shell";
import { Input, Label } from "@/components/ui/input";
import { SubmitButton } from "@/components/submit-button";

export default function Page() {
  const [state, action] = useActionState<FormState, FormData>(updatePassword, {});
  return (
    <AuthShell title="Nova senha" subtitle="Ao salvar, as outras sessões abertas serão encerradas.">
      <form action={action} className="space-y-5" noValidate>
        <div>
          <Label htmlFor="password">Nova senha</Label>
          <Input id="password" name="password" type="password" autoComplete="new-password" required minLength={10} maxLength={128} />
        </div>
        <div>
          <Label htmlFor="confirm">Confirme a senha</Label>
          <Input id="confirm" name="confirm" type="password" autoComplete="new-password" required />
        </div>
        <FormAlert error={state.error} />
        <SubmitButton className="w-full" size="lg" pendingText="Salvando…">Salvar senha</SubmitButton>
      </form>
    </AuthShell>
  );
}
