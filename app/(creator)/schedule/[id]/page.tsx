import { ScheduleDetailView } from "@/sections/scheduled-post/view/schedule-views";

export default async function ScheduleDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight">Scheduled Post</h1>
      </div>
      <ScheduleDetailView id={Number(id)} />
    </>
  );
}
