import { LottiePlayer } from "@/components/lottie-player";

export default function Loading() {
  return (
    <div className="grid min-h-[50dvh] place-items-center" aria-busy="true">
      <div className="flex flex-col items-center gap-3">
        <LottiePlayer src="/lottie/carregando.json" label="Carregando" className="size-16" loop />
        <p className="text-sm text-mute">Carregando…</p>
      </div>
    </div>
  );
}
