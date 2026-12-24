import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { fetchWithTimeout, secureCookieOptions } from "@/lib/supabase/cookies";

const PROTECTED = ["/painel", "/cursos", "/simulados", "/admin", "/conta"];

function buildCsp(nonce: string, supabaseUrl: string) {
  const isDev = process.env.NODE_ENV !== "production";
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isDev ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https://upload.wikimedia.org",
    "font-src 'self'",
    `connect-src 'self' ${supabaseUrl}`,
    "frame-ancestors 'none'",
    "base-uri 'self'",
    // Login social: o envio do formulário redireciona para o Supabase e o provedor.
    `form-action 'self' ${supabaseUrl} https://accounts.google.com https://github.com`,
    "object-src 'none'",
    "upgrade-insecure-requests",
  ].join("; ");
}

export async function middleware(request: NextRequest) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const nonce = btoa(crypto.randomUUID());
  const csp = buildCsp(nonce, supabaseUrl);

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", csp);

  let response = NextResponse.next({ request: { headers: requestHeaders } });

  const path = request.nextUrl.pathname;
  const isProtected = PROTECTED.some((p) => path === p || path.startsWith(`${p}/`));
  const hasSession = request.cookies.getAll().some((c) => c.name.startsWith("sb-") && c.name.includes("-auth-token"));

  // Visitante sem sessão: não há o que renovar, então nem consulta o Supabase.
  if (!hasSession) {
    if (isProtected) {
      const url = request.nextUrl.clone();
      url.pathname = "/entrar";
      url.search = `?next=${encodeURIComponent(path)}`;
      return NextResponse.redirect(url);
    }
    response.headers.set("Content-Security-Policy", csp);
    return response;
  }

  const supabase = createServerClient(supabaseUrl, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    global: { fetch: fetchWithTimeout(5000) },
    cookieOptions: secureCookieOptions,
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (toSet) => {
        toSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request: { headers: requestHeaders } });
        toSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, { ...options, ...secureCookieOptions }),
        );
      },
    },
  });

  // Renova a sessão e valida o usuário a cada requisição.
  // Se o Supabase falhar ou demorar, segue como deslogado em vez de travar.
  let user: Awaited<ReturnType<typeof supabase.auth.getUser>>["data"]["user"] = null;
  try {
    const { data } = await supabase.auth.getUser();
    user = data.user;
  } catch {
    user = null;
  }
  const data = { user };

  if (isProtected && !data.user) {
    const url = request.nextUrl.clone();
    url.pathname = "/entrar";
    url.search = `?next=${encodeURIComponent(path)}`;
    return NextResponse.redirect(url);
  }

  if ((path === "/entrar" || path === "/cadastro") && data.user) {
    const url = request.nextUrl.clone();
    url.pathname = "/painel";
    url.search = "";
    return NextResponse.redirect(url);
  }

  response.headers.set("Content-Security-Policy", csp);
  if (isProtected) response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export const config = {
  matcher: [
    {
      source: "/((?!_next/static|_next/image|favicon.ico|lottie/|.*\\.(?:svg|png|jpg|webp|json)$).*)",
      missing: [{ type: "header", key: "next-router-prefetch" }],
    },
  ],
};
