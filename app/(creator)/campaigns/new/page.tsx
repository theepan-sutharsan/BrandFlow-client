import { CampaignFormView } from "@/sections/campaign/view/campaign-views";

export default function NewCampaignPage() {
  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight">New Campaign</h1>
      </div>
      <CampaignFormView />
    </>
  );
}
