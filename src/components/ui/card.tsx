import * as React from "react";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("rounded-lg border border-line bg-ink-2", className)} {...props} />;
}

export function Badge({
  className,
  tone = "neutral",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { tone?: "neutral" | "sky" | "gold" | "danger" | "ok" }) {
  const tones = {
    neutral: "border-line-2 text-mute",
    sky: "border-sky/40 text-sky bg-sky-wash",
    gold: "border-gold/40 text-gold bg-gold-wash",
    danger: "border-danger/40 text-danger",
    ok: "border-ok/40 text-ok",
  };
  return (
    <span
      className={cn("inline-flex items-center rounded-sm border px-1.5 py-0.5 font-mono text-[11px] uppercase tracking-wider", tones[tone], className)}
      {...props}
    />
  );
}

export function Progress({ value, className, tone = "sky", label }: { value: number; className?: string; tone?: "sky" | "gold"; label: string }) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={Math.round(v)}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn("h-1.5 w-full overflow-hidden rounded-full bg-ink-3", className)}
    >
      <div className={cn("h-full rounded-full transition-[width] duration-500", tone === "gold" ? "bg-gold" : "bg-sky")} style={{ width: `${v}%` }} />
    </div>
  );
}
