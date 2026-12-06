import Link from "next/link";

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="group inline-flex items-baseline font-sans text-[24px] font-semibold leading-none tracking-[-0.04em]" aria-label="minhaCPA, início">
      <span className="text-mute transition-colors group-hover:text-paper">minha</span>
      <span className="text-paper">CPA</span>
      <span className="ml-0.5 inline-block size-1.5 rounded-full bg-gold" aria-hidden />
    </Link>
  );
}
