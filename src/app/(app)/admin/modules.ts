import "server-only";
import { createClient } from "@/lib/supabase/server";

export type ModuleOption = { id: string; number: number; title: string; cert: string };

export async function getModuleOptions(): Promise<ModuleOption[]> {
  const supabase = await createClient();
  const { data } = await supabase.from("modules").select("id, number, title, certifications(name, sort)").order("number");
  type Row = { id: string; number: number; title: string; certifications: { name: string; sort: number } };
  return ((data ?? []) as unknown as Row[])
    .sort((a, b) => a.certifications.sort - b.certifications.sort || a.number - b.number)
    .map((m) => ({ id: m.id, number: m.number, title: m.title, cert: m.certifications.name }));
}
