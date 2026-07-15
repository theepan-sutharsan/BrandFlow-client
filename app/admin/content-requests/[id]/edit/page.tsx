import { PageHeader } from "@/components/admin-shell";
import { AdminContentRequestEditView } from "@/sections/content-request/view/admin-content-request-views";

export default async function AdminContentRequestEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <>
      <PageHeader title="Edit Content Request" />
      <AdminContentRequestEditView id={Number(id)} />
    </>
  );
}
