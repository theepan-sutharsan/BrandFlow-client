import { ProfileView } from "@/sections/profile/profile-view";

export default function ProfilePage() {
  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight">Profile</h1>
        <p className="text-muted-foreground mt-2">Manage your creator profile</p>
      </div>
      <ProfileView />
    </>
  );
}
