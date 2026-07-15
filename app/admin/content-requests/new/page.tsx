import { PageHeader } from "@/components/admin-shell";
import { AdminContentRequestCreateView } from "@/sections/content-request/view/admin-content-request-views";

export default function AdminContentRequestNewPage() {
  return (
    <>
      <PageHeader title="New Content Request" />
      <AdminContentRequestCreateView />
    </>
  );
}
