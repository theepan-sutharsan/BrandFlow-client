import { PageHeader } from "@/components/admin-shell";
import { PlatformFormView } from "@/sections/platform/view/platform-views";

export default async function AdminPlatformEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <>
      <PageHeader title="Edit Platform" />
      <PlatformFormView platformId={Number(id)} />
    </>
  );
}
