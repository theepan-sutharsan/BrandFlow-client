import { BrandProfileFormView } from "@/sections/brand-profile/view/brand-profile-views";

export default function NewBrandProfilePage() {
  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight">New Brand Profile</h1>
      </div>
      <BrandProfileFormView />
    </>
  );
}
