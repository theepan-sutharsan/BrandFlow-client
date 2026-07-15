import { PageHeader } from "@/components/admin-shell";
import { AdminScheduledPostDetailView } from "@/sections/scheduled-post/view/admin-scheduled-post-views";

export default async function AdminScheduledPostDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <>
      <PageHeader title="Scheduled Post" />
      <AdminScheduledPostDetailView id={Number(id)} />
    </>
  );
}
