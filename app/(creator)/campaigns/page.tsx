import { CampaignListView } from "@/sections/campaign/view/campaign-views";

export default function CampaignsPage() {
  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight">Campaigns</h1>
        <p className="text-muted-foreground mt-2">Group related content generations</p>
      </div>
      <CampaignListView />
    </>
  );
}
