"use client";
import Link from "next/link";
import { useActionState } from "react";
import { signIn, type FormState } from "../actions";
import { FormAlert } from "../auth-shell";
import { Input, Label } from "@/components/ui/input";
import { SubmitButton } from "@/components/submit-button";

export function LoginForm({ next }: { next: string }) {
  const [state, action] = useActionState<FormState, FormData>(signIn, {});
  return (
    <form action={action} className="space-y-5" noValidate>
      <input type="hidden" name="next" value={next} />
      <div>
        <Label htmlFor="email">E-mail</Label>
        <Input id="email" name="email" type="email" autoComplete="email" required defaultValue={state.fields?.email} spellCheck={false} />
      </div>
      <div>
        <div className="flex items-baseline justify-between">
          <Label htmlFor="password">Senha</Label>
          <Link href="/recuperar" className="text-sm text-sky hover:underline">Esqueci a senha</Link>
        </div>
        <Input id="password" name="password" type="password" autoComplete="current-password" required />
      </div>
      <FormAlert error={state.error} />
      <SubmitButton className="w-full" size="lg" pendingText="Entrando…">Entrar</SubmitButton>
      <p className="text-center text-sm text-mute">
        Ainda não tem conta? <Link href="/cadastro" className="text-sky hover:underline">Criar conta</Link>
      </p>
    </form>
  );
}
