import { AuthenticatedRoute } from "@/components/auth-guard";
import { AdminShell } from "@/components/admin-shell";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthenticatedRoute allowedRoles={["admin"]}>
      <AdminShell>{children}</AdminShell>
    </AuthenticatedRoute>
  );
}
