import { PageHeader } from "@/components/admin-shell";
import { UserProfileView } from "@/sections/user/view/user-views";

export default async function AdminUserDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <>
      <PageHeader title="User Details" />
      <UserProfileView id={Number(id)} />
    </>
  );
}
