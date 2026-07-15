import { PageHeader } from "@/components/admin-shell";
import { AdminScheduledPostCreateView } from "@/sections/scheduled-post/view/admin-scheduled-post-views";

export default function AdminScheduledPostNewPage() {
  return (
    <>
      <PageHeader title="New Scheduled Post" />
      <AdminScheduledPostCreateView />
    </>
  );
}
