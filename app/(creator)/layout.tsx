import { AuthenticatedRoute } from "@/components/auth-guard";
import { CreatorShell } from "@/components/creator-shell";

export default function CreatorLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthenticatedRoute allowedRoles={["creator"]}>
      <CreatorShell>{children}</CreatorShell>
    </AuthenticatedRoute>
  );
}
