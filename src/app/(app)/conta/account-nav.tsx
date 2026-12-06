"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const items = [
  { href: "/conta", label: "Perfil" },
  { href: "/conta/historico", label: "Histórico" },
  { href: "/conta/links", label: "Links úteis" },
  { href: "/conta/privacidade", label: "Privacidade e dados" },
];

export function AccountNav() {
  const path = usePathname();
  return (
    <nav aria-label="Seções da conta" className="flex gap-1 overflow-x-auto border-b border-line text-sm">
      {items.map((it) => {
        const active = path === it.href;
        return (
          <Link
            key={it.href}
            href={it.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "-mb-px whitespace-nowrap border-b-2 px-3 py-2.5 transition-colors",
              active ? "border-gold text-paper" : "border-transparent text-mute hover:text-paper",
            )}
          >
            {it.label}
          </Link>
        );
      })}
    </nav>
  );
}
