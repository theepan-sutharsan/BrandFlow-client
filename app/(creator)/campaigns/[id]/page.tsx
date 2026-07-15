import { CampaignDetailView } from "@/sections/campaign/view/campaign-views";

export default async function CampaignDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight">Campaign</h1>
      </div>
      <CampaignDetailView id={Number(id)} />
    </>
  );
}
