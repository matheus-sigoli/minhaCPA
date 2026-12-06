"use client";
import { useActionState, useState } from "react";
import { deleteAccount, type AccountState } from "../actions";
import { FormAlert } from "@/app/(auth)/auth-shell";
import { Input, Label } from "@/components/ui/input";
import { SubmitButton } from "@/components/submit-button";
import { Button } from "@/components/ui/button";

export function DeleteAccountForm() {
  const [state, action] = useActionState<AccountState, FormData>(deleteAccount, {});
  const [open, setOpen] = useState(false);
  const [confirm, setConfirm] = useState("");

  if (!open) {
    return (
      <Button variant="danger" className="mt-5" onClick={() => setOpen(true)}>Quero excluir minha conta</Button>
    );
  }
  return (
    <form action={action} className="mt-5 space-y-4" noValidate>
      <div>
        <Label htmlFor="del-password">Sua senha</Label>
        <Input id="del-password" name="password" type="password" autoComplete="current-password" required />
      </div>
      <div>
        <Label htmlFor="del-confirm">Digite EXCLUIR para confirmar</Label>
        <Input id="del-confirm" name="confirm" autoComplete="off" spellCheck={false} value={confirm} onChange={(e) => setConfirm(e.target.value)} />
      </div>
      <FormAlert error={state.error} />
      <div className="flex gap-2">
        <SubmitButton variant="danger" disabled={confirm.trim() !== "EXCLUIR"} pendingText="Excluindo…">Excluir definitivamente</SubmitButton>
        <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancelar</Button>
      </div>
    </form>
  );
}
