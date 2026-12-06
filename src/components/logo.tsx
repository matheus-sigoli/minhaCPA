import Link from "next/link";

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="group inline-flex items-baseline gap-0.5 font-display text-[22px] leading-none tracking-tight" aria-label="minhaCPA, início">
      <span className="text-mute transition-colors group-hover:text-paper">minha</span>
      <span className="font-semibold text-paper">CPA</span>
      <span className="ml-0.5 inline-block size-1.5 translate-y-[-2px] rounded-full bg-gold" aria-hidden />
    </Link>
  );
}
