import { PageHeader } from "@/components/admin-shell";
import { AdminContentRequestDetailView } from "@/sections/content-request/view/admin-content-request-views";

export default async function AdminContentRequestDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <>
      <PageHeader title="Content Request" />
      <AdminContentRequestDetailView id={Number(id)} />
    </>
  );
}
