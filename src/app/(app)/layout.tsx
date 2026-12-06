import { SiteHeader } from "@/components/site-header";
import { requireUser } from "@/lib/auth";

// Defesa em profundidade: o middleware já redireciona, e o layout confere de novo.
export default async function AppLayout({ children }: { children: React.ReactNode }) {
  await requireUser();
  return (
    <>
      <SiteHeader />
      <main id="conteudo" className="mx-auto max-w-6xl px-5 pb-24 pt-10">{children}</main>
    </>
  );
}
