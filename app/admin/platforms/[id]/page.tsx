import { PageHeader } from "@/components/admin-shell";
import { PlatformProfileView } from "@/sections/platform/view/platform-views";

export default async function AdminPlatformDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <>
      <PageHeader title="Platform Details" />
      <PlatformProfileView id={Number(id)} />
    </>
  );
}
