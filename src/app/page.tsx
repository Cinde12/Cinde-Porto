import Portfolio from "@/components/portfolio";
import { createClient } from "@/lib/supabase/server";
import { sampleCertificates, sampleProjects } from "@/lib/data";

export const revalidate = 0;
export default async function Home() {
  let projects = sampleProjects;
  let certificates = sampleCertificates;
  try {
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      const supabase = await createClient();
      const [p, c] = await Promise.all([
        supabase.from("projects").select("*").order("created_at", { ascending: false }),
        supabase.from("certificates").select("*").order("issued_at", { ascending: false })
      ]);
      if (!p.error && p.data) projects = p.data as typeof sampleProjects;
      if (!c.error && c.data) certificates = c.data as typeof sampleCertificates;
    }
  } catch { /* Preview mode uses sample content until Supabase is configured. */ }
  return <Portfolio projects={projects} certificates={certificates} />;
}