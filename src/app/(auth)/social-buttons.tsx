import Link from "next/link";
import { getAuthSettings, type OAuthProvider } from "@/lib/auth-providers";
import { signInWithProvider } from "./actions";

const LABELS: Record<OAuthProvider, string> = { google: "Continuar com Google", github: "Continuar com GitHub" };

function GoogleIcon() {
  return (
    <svg viewBox="0 0 48 48" className="size-5" aria-hidden>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden>
      <path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5z" />
    </svg>
  );
}

// Só aparecem os provedores ativos no Supabase. Sem nenhum ativo, o bloco some.
export async function SocialButtons({ next = "/painel" }: { next?: string }) {
  const { external } = await getAuthSettings();
  const providers = (Object.keys(LABELS) as OAuthProvider[]).filter((p) => external[p]);
  if (providers.length === 0) return null;

  return (
    <div className="mb-8">
      <div className="space-y-3">
        {providers.map((p) => (
          <form key={p} action={signInWithProvider}>
            <input type="hidden" name="provider" value={p} />
            <input type="hidden" name="next" value={next} />
            <button
              type="submit"
              className="flex h-12 w-full items-center justify-center gap-3 rounded-md border border-line bg-paper text-[15px] font-medium text-ink transition-colors hover:bg-[#e8ecf1]"
            >
              {p === "google" ? <GoogleIcon /> : <GitHubIcon />}
              {LABELS[p]}
            </button>
          </form>
        ))}
      </div>
      <p className="mt-3 text-xs leading-relaxed text-mute-2">
        Ao continuar, você aceita os <Link href="/termos" className="text-sky hover:underline">Termos de Uso</Link> e a{" "}
        <Link href="/privacidade" className="text-sky hover:underline">Política de Privacidade</Link>.
      </p>
      <div className="mt-8 flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-mute-2" aria-hidden>
        <span className="h-px flex-1 bg-line" />ou com e-mail<span className="h-px flex-1 bg-line" />
      </div>
    </div>
  );
}
