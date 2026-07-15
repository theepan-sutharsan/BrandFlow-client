import { ReviewWorkspaceView } from "@/sections/content-item/review-workspace-view";

export default async function ContentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight">Review Workspace</h1>
        <p className="text-muted-foreground mt-2">Edit, approve, reject, and schedule variants</p>
      </div>
      <ReviewWorkspaceView requestId={Number(id)} />
    </>
  );
}
