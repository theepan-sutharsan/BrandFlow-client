import { PageHeader } from "@/components/admin-shell";
import { AdminDashboardView } from "@/sections/dashboard/admin-dashboard-view";

export default function AdminDashboardPage() {
  return (
    <>
      <PageHeader title="Admin Dashboard" description="Platform management overview" />
      <AdminDashboardView />
    </>
  );
}
