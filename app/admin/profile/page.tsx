import { AuthenticatedRoute } from "@/components/auth-guard";
import { ProfileView } from "@/sections/profile/profile-view";

export default function AdminProfilePage() {
  return (
    <AuthenticatedRoute allowedRoles={["admin"]}>
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight">Profile</h1>
        <p className="text-muted-foreground mt-2">Manage your admin account</p>
      </div>
      <ProfileView />
    </AuthenticatedRoute>
  );
}
