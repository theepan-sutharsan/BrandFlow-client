import { PageHeader } from "@/components/admin-shell";
import { UserListView } from "@/sections/user/view/user-views";

export default function AdminUsersPage() {
  return (
    <>
      <PageHeader title="Users" description="Manage creators and administrators" />
      <UserListView />
    </>
  );
}
