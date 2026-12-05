import AdminDashboard from "@/components/admin/AdminDashboard";
import { getAdminAuthContext, isAdministrator } from "@/lib/supabase/admin";
import { notFound, redirect } from "next/navigation";

export default async function AdminPage() {
  const { user, verificationFailed } = await getAdminAuthContext();

  if (verificationFailed || !user) {
    redirect("/admin/login");
  }

  if (!isAdministrator(user)) {
    notFound();
  }

  return <AdminDashboard />;
}