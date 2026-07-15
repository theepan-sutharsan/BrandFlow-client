import { PageHeader } from "@/components/admin-shell";
import { AdminContentRequestListView } from "@/sections/content-request/view/admin-content-request-views";

export default function AdminContentRequestsPage() {
  return (
    <>
      <PageHeader title="Content Requests" description="All generation jobs across creators" />
      <AdminContentRequestListView />
    </>
  );
}
