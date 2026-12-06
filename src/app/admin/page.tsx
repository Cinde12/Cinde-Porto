import { createClient } from "@/lib/supabase/server";
import AdminDashboard from "@/components/admin-dashboard";
import { redirect } from "next/navigation";

export default async function AdminPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");
  const [p,c] = await Promise.all([
    supabase.from("projects").select("*").order("created_at",{ascending:false}),
    supabase.from("certificates").select("*").order("issued_at",{ascending:false})
  ]);
  return <AdminDashboard email={user.email ?? ""} initialProjects={p.data ?? []} initialCertificates={c.data ?? []}/>;
}