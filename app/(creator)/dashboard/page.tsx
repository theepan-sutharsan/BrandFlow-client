import { PageHeader } from "@/components/admin-shell";
import { CreatorDashboardView } from "@/sections/dashboard/creator-dashboard-view";

export default function DashboardPage() {
  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-2">Your generations, approvals, and scheduled posts</p>
      </div>
      <CreatorDashboardView />
    </>
  );
}
