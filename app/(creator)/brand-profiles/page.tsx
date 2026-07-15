import { BrandProfileListView } from "@/sections/brand-profile/view/brand-profile-views";

export default function BrandProfilesPage() {
  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight">Brand Profiles</h1>
        <p className="text-muted-foreground mt-2">Saved voice presets for generation</p>
      </div>
      <BrandProfileListView />
    </>
  );
}
