import { ContentHistoryView } from "@/sections/content-request/view/content-request-list-view";

export default function ContentPage() {
  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight">Content History</h1>
        <p className="text-muted-foreground mt-2">All generation requests and variants</p>
      </div>
      <ContentHistoryView />
    </>
  );
}
