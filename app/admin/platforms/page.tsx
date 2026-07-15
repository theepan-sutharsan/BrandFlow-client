import { PageHeader } from "@/components/admin-shell";
import { PlatformListView } from "@/sections/platform/view/platform-views";

export default function AdminPlatformsPage() {
  return (
    <>
      <PageHeader title="Platforms" description="Social platform catalog" />
      <PlatformListView />
    </>
  );
}
