import { PageHeader } from "@/components/admin-shell";
import { AdminScheduledPostEditView } from "@/sections/scheduled-post/view/admin-scheduled-post-views";

export default async function AdminScheduledPostEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <>
      <PageHeader title="Edit Scheduled Post" />
      <AdminScheduledPostEditView id={Number(id)} />
    </>
  );
}
