import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { LottiePlayer } from "@/components/lottie-player";
import { RevealOnScroll } from "@/components/reveal";
import { createClient } from "@/lib/supabase/server";
import { formatDuration } from "@/lib/utils";
import { HeroQuestion } from "./hero-question";

type Module = { id: string; number: number; title: string; weight_pct: number; summary: string };
type Cert = {
  slug: string; name: string; tagline: string; description: string;
  exam_questions: number | null; exam_minutes: number | null; pass_pct: number | null;
  status: "disponivel" | "em_breve"; modules: Module[];
};

const CREATOR_PHOTO = "/criador/matheus-sigoli.jpg";
const PHOTO = "https://upload.wikimedia.org/wikipedia/commons/b/b8/Sao_Paulo_Stock_Exchange.jpg";
const fields = ["bg-[#6fa9cc]", "bg-sky", "bg-[#b9d9ee]", "bg-gold"];
const marks: Record<string, string> = { cpa: "CPA", "c-pro-r": "R", "c-pro-i": "I" };
const lines: Record<string, string> = {
  cpa: "A porta de entrada, obrigatória para as outras duas.",
  "c-pro-r": "Para quem atende e cuida do relacionamento com o cliente.",
  "c-pro-i": "Para quem assessora investimentos, com visão mais técnica.",
};

const btnLight = "inline-flex h-12 items-center bg-paper px-6 text-[15px] font-medium text-ink transition-[background-color,transform] duration-150 hover:bg-sky active:translate-y-px";
const btnLine = "inline-flex h-12 items-center text-[15px] font-medium text-paper underline decoration-mute-2 underline-offset-[6px] transition-colors hover:decoration-sky";

export default async function Home({ searchParams }: { searchParams: Promise<{ conta?: string }> }) {
  const { conta } = await searchParams;
  const supabase = await createClient();
  const [{ data }, { data: counts }] = await Promise.all([
    supabase
      .from("certifications")
      .select("slug, name, tagline, description, exam_questions, exam_minutes, pass_pct, status, modules(id, number, title, weight_pct, summary)")
      .order("sort")
      .order("number", { referencedTable: "modules" }),
    supabase.rpc("module_lesson_counts"),
  ]);
  const lessonCount = new Map(((counts ?? []) as { module_id: string; lessons: number }[]).map((c) => [c.module_id, c.lessons]));
  const certs = (data ?? []) as unknown as Cert[];
  const cpa = certs.find((c) => c.slug === "cpa");
  const modules = cpa?.modules ?? [];
  const totalLessons = modules.reduce((s, m) => s + (lessonCount.get(m.id) ?? 0), 0);
  const questions = cpa?.exam_questions ?? 50;
  const duration = formatDuration(cpa?.exam_minutes ?? 150);
  const pass = Math.round(cpa?.pass_pct ?? 70);

  return (
    <>
      <SiteHeader />
      <RevealOnScroll />
      <main id="conteudo">
        {conta === "excluida" && (
          <p role="status" className="mx-auto max-w-[1440px] px-5 pt-6 text-sm text-ok md:px-8">
            Sua conta e todos os dados ligados a ela foram excluídos.
          </p>
        )}

        {/* Hero: o nome gigante com uma questão real na frente, como a modelo da referência */}
        <section className="relative mx-auto max-w-[1440px] overflow-hidden px-5 pb-12 pt-10 md:px-8 xl:min-h-[max(780px,calc(100svh-6rem))] xl:pb-10 xl:pt-12">
          <p className="hero-in max-w-[14ch] text-[13px] font-medium uppercase leading-[1.7] tracking-[0.28em] text-mute xl:absolute xl:left-8 xl:top-12">
            Estude do jeito que a prova cobra.
          </p>

          <h1 className="hero-word mt-8 select-none whitespace-nowrap text-center font-sans font-semibold leading-[0.8] tracking-[-0.065em] text-[clamp(76px,19.5vw,300px)] xl:absolute xl:inset-x-0 xl:top-1/2 xl:mt-0 xl:-translate-y-[58%]">
            <span className="text-mute-2">minha</span><span className="text-paper">CPA</span>
          </h1>

          <div className="hero-in-late relative z-10 mt-10 flex justify-center xl:absolute xl:left-1/2 xl:top-1/2 xl:mt-0 xl:-translate-x-1/2 xl:-translate-y-[46%]">
            <HeroQuestion />
          </div>

          <div className="hero-in relative z-10 mt-10 flex flex-col gap-8 xl:absolute xl:inset-x-8 xl:bottom-10 xl:mt-0 xl:flex-row xl:items-end xl:justify-between">
            <div className="max-w-[34ch]">
              <p className="text-[17px] leading-relaxed text-paper">
                Aulas e simulados gratuitos para a CPA da ANBIMA, organizados pelo Programa Detalhado de 2026.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-6">
                <Link href="/cadastro" className={btnLight}>Começar a estudar</Link>
                <Link href="/entrar" className={btnLine}>Já tenho conta</Link>
              </div>
            </div>
            <dl className="grid grid-cols-3 gap-6 text-right xl:block xl:space-y-1 xl:text-[13px] xl:uppercase xl:tracking-[0.28em] xl:text-mute">
              <div className="text-left xl:text-right"><dt className="sr-only">Questões</dt><dd><span className="text-3xl font-semibold tracking-normal text-paper xl:text-[13px] xl:font-medium xl:text-mute">{questions}</span> questões</dd></div>
              <div className="text-left xl:text-right"><dt className="sr-only">Duração</dt><dd><span className="text-3xl font-semibold tracking-normal text-paper xl:text-[13px] xl:font-medium xl:text-mute">{duration}</span> de prova</dd></div>
              <div className="text-left xl:text-right"><dt className="sr-only">Para passar</dt><dd><span className="text-3xl font-semibold tracking-normal text-gold xl:text-[13px] xl:font-medium">{pass}%</span> para passar</dd></div>
            </dl>
          </div>
        </section>

        {/* Faixa das certificações (a faixa de categorias da referência, invertida) */}
        <section id="trilha" aria-labelledby="trilha-t" className="scroll-mt-24 bg-paper text-ink">
          <h2 id="trilha-t" className="sr-only">As três certificações ANBIMA</h2>
          <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-12 md:grid-cols-3 md:px-8 md:py-14">
            {certs.map((c, i) => (
              <article key={c.slug} data-reveal style={{ transitionDelay: `${i * 80}ms` }} className="flex gap-5">
                <div className={`grid h-[132px] w-[104px] shrink-0 place-items-end p-2.5 ${c.status === "disponivel" ? "bg-ink text-paper" : "bg-[#cfd3da] text-ink"}`} aria-hidden>
                  <span className="text-[40px] font-semibold leading-none tracking-[-0.05em]">{marks[c.slug] ?? c.name}</span>
                </div>
                <div className="flex flex-col">
                  <h3 className="text-[19px] font-semibold uppercase tracking-[0.14em]">{c.name}</h3>
                  <p className="mt-2 max-w-[30ch] text-[15px] leading-snug text-[#30353f]">{lines[c.slug] ?? `${c.tagline}.`}</p>
                  {c.status === "disponivel" ? (
                    <Link href="/cadastro" className="mt-auto pt-4 text-[14px] font-medium underline underline-offset-4 hover:decoration-2">Estudar a {c.name} →</Link>
                  ) : (
                    <p className="mt-auto pt-4 text-[14px] text-[#5b6270]">Em breve · exige a CPA</p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Banner de temporada: a prova nova de 2026, com foto real do pregão */}
        <section aria-labelledby="nova-t" className="relative bg-ink-3">
          <div className="mx-auto grid max-w-[1440px] lg:grid-cols-2">
            <div className="flex flex-col justify-center px-5 py-20 md:px-8 lg:py-28">
              <p data-reveal className="text-[13px] font-medium uppercase tracking-[0.28em] text-mute">Desde janeiro de 2026</p>
              <h2 id="nova-t" data-reveal style={{ transitionDelay: "80ms" }} className="mt-5 text-[clamp(52px,7vw,104px)] font-semibold uppercase leading-[0.9] tracking-[-0.04em]">
                Nova prova.<br />Novo jeito.
              </h2>
              <p data-reveal style={{ transitionDelay: "160ms" }} className="mt-7 max-w-[44ch] text-[17px] leading-relaxed text-paper">
                CPA-10, CPA-20 e CEA deram lugar a CPA, C-Pro R e C-Pro I. As questões agora colocam um cliente na sua frente, e é assim que você treina aqui.
              </p>
              <div data-reveal style={{ transitionDelay: "240ms" }} className="mt-9">
                <Link href="/cadastro" className={btnLight}>Ver as aulas</Link>
              </div>
            </div>
            <figure className="relative min-h-[340px] overflow-hidden lg:min-h-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PHOTO}
                alt="Salão da Bolsa de Valores de São Paulo, a Bovespa"
                loading="lazy"
                decoding="async"
                className="photo-drift absolute inset-0 size-full object-cover grayscale contrast-[1.08]"
              />
              <figcaption className="absolute bottom-3 right-4 bg-ink/80 px-2 py-1 text-[12px] text-mute">Bolsa de Valores de São Paulo</figcaption>
            </figure>
          </div>
        </section>

        {/* Faixa de benefícios: números no lugar de ícones */}
        <section id="prova" aria-labelledby="prova-t" className="scroll-mt-24">
          <h2 id="prova-t" className="sr-only">Como o minhaCPA prepara você</h2>
          <div className="mx-auto grid max-w-[1440px] gap-x-8 gap-y-10 px-5 py-16 sm:grid-cols-2 md:px-8 lg:grid-cols-4 lg:py-20">
            <div data-reveal className="flex items-center gap-4">
              <LottiePlayer src="/lottie/nota-de-corte.json" label={`Anel preenchido até a nota de corte de ${pass}%`} className="size-16 shrink-0" playOnView />
              <div>
                <p className="text-[15px] font-semibold uppercase tracking-[0.12em]">Nota de corte {pass}%</p>
                <p className="mt-1 text-[15px] text-mute">Marcada em cada resultado</p>
              </div>
            </div>
            {[
              [String(questions), "Simulado completo", `${duration}, no peso de cada módulo`],
              [String(totalLessons || 19), "Aulas por tópico", "Cada uma termina no que cai"],
              ["R$ 0", "Grátis de verdade", "E seus dados protegidos pela LGPD"],
            ].map(([n, t, d], i) => (
              <div key={t} data-reveal style={{ transitionDelay: `${(i + 1) * 80}ms` }} className="flex items-center gap-4">
                <span className="w-16 shrink-0 text-center text-[30px] font-semibold leading-none tracking-[-0.04em] text-sky">{n}</span>
                <div>
                  <p className="text-[15px] font-semibold uppercase tracking-[0.12em]">{t}</p>
                  <p className="mt-1 text-[15px] text-mute">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Destaques: os quatro módulos (o "Best of" da referência) */}
        <section id="modulos" aria-labelledby="mod-t" className="scroll-mt-24 bg-ink-2">
          <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-8 lg:py-28">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="flex items-end gap-6">
                <h2 id="mod-t" data-reveal className="text-[clamp(32px,3.6vw,52px)] font-semibold uppercase leading-none tracking-[-0.03em]">Os quatro módulos</h2>
                <LottiePlayer src="/lottie/pesos.json" label="Barras com o peso de cada módulo na prova: 20, 40, 30 e 10 por cento" className="hidden h-12 w-[82px] sm:block" playOnView />
              </div>
              <Link href="/cadastro" className="text-[14px] font-medium uppercase tracking-[0.14em] underline decoration-mute-2 underline-offset-[6px] hover:decoration-sky">Ver o curso</Link>
            </div>
            <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {modules.map((m, i) => (
                <li key={m.number} data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
                  <Link href="/cadastro" className="group block">
                    <div className={`relative flex aspect-[4/5] flex-col justify-between overflow-hidden p-5 text-ink ${fields[i] ?? "bg-sky"}`}>
                      <div className="flex items-start justify-between text-[14px] font-medium">
                        <span>Módulo {m.number}</span>
                        <span>{lessonCount.get(m.id) ?? 0} aulas</span>
                      </div>
                      <p className="text-[clamp(84px,9vw,136px)] font-semibold leading-[0.8] tracking-[-0.06em] transition-transform duration-300 group-hover:-translate-y-1">
                        {m.weight_pct}<span className="text-[0.42em] tracking-[-0.02em]">%</span>
                      </p>
                    </div>
                    <h3 className="mt-4 text-[17px] font-semibold leading-snug group-hover:text-sky">{m.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-snug text-mute">{m.summary}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Quem fez: o criador do projeto */}
        <section id="criador" aria-labelledby="criador-t" className="scroll-mt-24 bg-paper text-ink">
          <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 py-20 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:px-8 lg:gap-16 lg:py-28">
            <figure data-reveal className="relative aspect-[4/5] w-full max-w-[460px] overflow-hidden bg-[#cfd3da]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={CREATOR_PHOTO} alt="Matheus Sigoli, criador do minhaCPA" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover grayscale" />
            </figure>
            <div>
              <p data-reveal className="text-[13px] font-medium uppercase tracking-[0.28em] text-[#5b6270]">Quem fez</p>
              <h2 id="criador-t" data-reveal style={{ transitionDelay: "80ms" }} className="mt-5 text-[clamp(52px,7vw,112px)] font-semibold uppercase leading-[0.88] tracking-[-0.045em]">
                Matheus<br />Sigoli
              </h2>
              <p data-reveal style={{ transitionDelay: "160ms" }} className="mt-8 max-w-[46ch] text-[18px] leading-relaxed text-[#30353f]">
                Criador e desenvolvedor do minhaCPA. Montei a plataforma que eu queria ter encontrado para estudar para as
                certificações ANBIMA: gratuita, organizada pelo programa oficial e com simulados no formato da prova.
              </p>
              <div data-reveal style={{ transitionDelay: "240ms" }} className="mt-9 flex flex-wrap items-center gap-6">
                <a href="https://github.com/matheus-sigoli" target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center bg-ink px-6 text-[15px] font-medium text-paper transition-[background-color,transform] duration-150 hover:bg-[#23272f] active:translate-y-px">
                  GitHub de Matheus Sigoli
                </a>
                <a href="https://github.com/matheus-sigoli/minhaCPA" target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center text-[15px] font-medium underline decoration-[#9aa2ae] underline-offset-[6px] transition-colors hover:decoration-ink">
                  Código do projeto
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Fechamento */}
        <section aria-labelledby="fim-t" className="mx-auto max-w-[1440px] px-5 py-20 md:px-8 lg:py-28">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <h2 id="fim-t" data-reveal className="max-w-[16ch] text-[clamp(40px,5vw,76px)] font-semibold uppercase leading-[0.92] tracking-[-0.04em]">
              Sua aprovação começa pelo módulo 1.
            </h2>
            <div data-reveal style={{ transitionDelay: "100ms" }} className="flex flex-wrap items-center gap-6">
              <Link href="/cadastro" className="inline-flex h-12 items-center bg-gold px-6 text-[15px] font-medium text-ink transition-[background-color,transform] duration-150 hover:bg-[#e6c677] active:translate-y-px">Criar conta grátis</Link>
              <Link href="/privacidade" className={btnLine}>Como cuidamos dos dados</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
