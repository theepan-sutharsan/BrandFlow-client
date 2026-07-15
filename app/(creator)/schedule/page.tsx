import { ScheduleListView } from "@/sections/scheduled-post/view/schedule-views";

export default function SchedulePage() {
  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight">Scheduled Posts</h1>
        <p className="text-muted-foreground mt-2">Upcoming and published posts</p>
      </div>
      <ScheduleListView />
    </>
  );
}
