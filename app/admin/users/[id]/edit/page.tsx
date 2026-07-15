import { PageHeader } from "@/components/admin-shell";
import { UserEditView } from "@/sections/user/view/user-views";

export default async function AdminUserEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <>
      <PageHeader title="Edit User" />
      <UserEditView id={Number(id)} />
    </>
  );
}
