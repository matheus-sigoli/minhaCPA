"use client";
import Link from "next/link";
import { useActionState } from "react";
import { signUp, type FormState } from "../actions";
import { FormAlert } from "../auth-shell";
import { Input, Label } from "@/components/ui/input";
import { SubmitButton } from "@/components/submit-button";

export function SignUpForm() {
  const [state, action] = useActionState<FormState, FormData>(signUp, {});
  if (state.ok) return <FormAlert ok={state.ok} />;
  return (
    <form action={action} className="space-y-5" noValidate>
      <div>
        <Label htmlFor="fullName">Nome</Label>
        <Input id="fullName" name="fullName" autoComplete="name" required maxLength={120} defaultValue={state.fields?.fullName} />
      </div>
      <div>
        <Label htmlFor="email">E-mail</Label>
        <Input id="email" name="email" type="email" autoComplete="email" required spellCheck={false} defaultValue={state.fields?.email} />
      </div>
      <div>
        <Label htmlFor="password">Senha</Label>
        <Input id="password" name="password" type="password" autoComplete="new-password" required minLength={10} maxLength={128} aria-describedby="password-hint" />
        <p id="password-hint" className="mt-1.5 text-xs text-mute-2">Pelo menos 10 caracteres. Uma frase longa funciona bem.</p>
      </div>
      <label className="flex items-start gap-3 text-sm leading-relaxed text-mute">
        <input type="checkbox" name="privacy" required className="mt-1 size-4 shrink-0 accent-[#d9b45a]" />
        <span>
          Li e aceito os <Link href="/termos" target="_blank" className="text-sky hover:underline">Termos de Uso</Link> e a{" "}
          <Link href="/privacidade" target="_blank" className="text-sky hover:underline">Política de Privacidade</Link>.
        </span>
      </label>
      <FormAlert error={state.error} />
      <SubmitButton className="w-full" size="lg" pendingText="Criando conta…">Criar conta</SubmitButton>
      <p className="text-center text-sm text-mute">
        Já tem conta? <Link href="/entrar" className="text-sky hover:underline">Entrar</Link>
      </p>
    </form>
  );
}
