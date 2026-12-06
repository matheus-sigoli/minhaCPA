import { z } from "zod";

export const uuid = z.string().uuid();

export const email = z.string().trim().toLowerCase().email("Informe um e-mail válido.").max(254);

// Senha: mínimo 10, máximo alto, qualquer caractere (vibesec: não exigir classes específicas).
export const password = z
  .string()
  .min(10, "A senha precisa de pelo menos 10 caracteres.")
  .max(128, "A senha pode ter no máximo 128 caracteres.");

export const fullName = z.string().trim().min(2, "Informe seu nome.").max(120);
