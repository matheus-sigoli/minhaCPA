"use client";
import { useActionState } from "react";
import { updatePassword, type FormState } from "@/app/(auth)/actions";
import { FormAlert } from "@/app/(auth)/auth-shell";
import { Input, Label } from "@/components/ui/input";
import { SubmitButton } from "@/components/submit-button";

// Ao salvar, as outras sessões são encerradas (signOut scope "others").
export function ChangePasswordForm() {
  const [state, action] = useActionState<FormState, FormData>(updatePassword, {});
  return (
    <form action={action} className="space-y-5" noValidate>
      <div>
        <Label htmlFor="password">Nova senha</Label>
        <Input id="password" name="password" type="password" autoComplete="new-password" required minLength={10} maxLength={128} />
      </div>
      <div>
        <Label htmlFor="confirm">Confirme a nova senha</Label>
        <Input id="confirm" name="confirm" type="password" autoComplete="new-password" required />
      </div>
      <FormAlert error={state.error} ok={state.ok} />
      <SubmitButton pendingText="Salvando…">Salvar nova senha</SubmitButton>
    </form>
  );
}
