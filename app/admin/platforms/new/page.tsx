import { PageHeader } from "@/components/admin-shell";
import { PlatformFormView } from "@/sections/platform/view/platform-views";

export default function AdminPlatformNewPage() {
  return (
    <>
      <PageHeader title="New Platform" />
      <PlatformFormView />
    </>
  );
}
