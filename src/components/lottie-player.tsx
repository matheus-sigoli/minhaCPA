"use client";

import { useEffect, useRef } from "react";

// Usa o build "light" do lottie-web (sem expressões/eval), compatível com a CSP sem 'unsafe-eval'.
export function LottiePlayer({ src, label, className, loop = false }: { src: string; label: string; className?: string; loop?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let anim: { destroy: () => void; goToAndStop: (f: number, isFrame: boolean) => void; totalFrames: number } | undefined;
    let cancelled = false;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    import("lottie-web/build/player/lottie_light").then(({ default: lottie }) => {
      if (cancelled || !ref.current) return;
      const a = lottie.loadAnimation({ container: ref.current, renderer: "svg", loop, autoplay: !reduce, path: src });
      anim = a;
      if (reduce) a.addEventListener("DOMLoaded", () => a.goToAndStop(a.totalFrames - 1, true));
    });
    return () => {
      cancelled = true;
      anim?.destroy();
    };
  }, [src, loop]);
  return <div ref={ref} role="img" aria-label={label} className={className} />;
}
