"use client";
import { useActionState } from "react";
import { updateName, type AccountState } from "./actions";
import { FormAlert } from "@/app/(auth)/auth-shell";
import { Input, Label } from "@/components/ui/input";
import { SubmitButton } from "@/components/submit-button";

export function NameForm({ defaultName }: { defaultName: string }) {
  const [state, action] = useActionState<AccountState, FormData>(updateName, {});
  return (
    <form action={action} className="space-y-4" noValidate>
      <div>
        <Label htmlFor="fullName">Nome</Label>
        <Input id="fullName" name="fullName" autoComplete="name" required maxLength={120} defaultValue={defaultName} />
      </div>
      <FormAlert error={state.error} ok={state.ok} />
      <SubmitButton variant="outline" pendingText="Salvando…">Salvar nome</SubmitButton>
    </form>
  );
}
