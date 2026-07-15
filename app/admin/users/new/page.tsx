import { PageHeader } from "@/components/admin-shell";
import { UserCreateView } from "@/sections/user/view/user-views";

export default function AdminUserNewPage() {
  return (
    <>
      <PageHeader title="New User" />
      <UserCreateView />
    </>
  );
}
