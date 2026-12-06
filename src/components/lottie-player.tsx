"use client";

import { useEffect, useRef } from "react";

type Anim = { destroy: () => void; play: () => void; goToAndStop: (f: number, isFrame: boolean) => void; totalFrames: number; addEventListener: (e: string, cb: () => void) => void };

/**
 * Toca uma animação Lottie (build "light", sem eval, compatível com a CSP).
 * playOnView: só começa quando entra na tela. Com movimento reduzido, mostra o quadro final.
 */
export function LottiePlayer({ src, label, className, loop = false, playOnView = false }: { src: string; label: string; className?: string; loop?: boolean; playOnView?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let anim: Anim | undefined;
    let io: IntersectionObserver | undefined;
    let cancelled = false;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    import("lottie-web/build/player/lottie_light").then(({ default: lottie }) => {
      if (cancelled || !ref.current) return;
      const a = lottie.loadAnimation({ container: ref.current, renderer: "svg", loop, autoplay: !reduce && !playOnView, path: src }) as unknown as Anim;
      anim = a;
      if (reduce) {
        a.addEventListener("DOMLoaded", () => a.goToAndStop(a.totalFrames - 1, true));
      } else if (playOnView && ref.current) {
        io = new IntersectionObserver((entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            a.play();
            io?.disconnect();
          }
        }, { threshold: 0.4 });
        io.observe(ref.current);
      }
    });
    return () => {
      cancelled = true;
      io?.disconnect();
      anim?.destroy();
    };
  }, [src, loop, playOnView]);
  return <div ref={ref} role="img" aria-label={label} className={className} />;
}
