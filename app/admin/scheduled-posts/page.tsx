import { PageHeader } from "@/components/admin-shell";
import { AdminScheduledPostListView } from "@/sections/scheduled-post/view/admin-scheduled-post-views";

export default function AdminScheduledPostsPage() {
  return (
    <>
      <PageHeader title="Scheduled Posts" description="Monitor publish queue and n8n dispatch" />
      <AdminScheduledPostListView />
    </>
  );
}
