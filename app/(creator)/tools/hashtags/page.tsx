import { HashtagToolView } from "@/sections/tools/tools-views";

export default function HashtagsPage() {
  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight">Hashtag Suggester</h1>
        <p className="text-muted-foreground mt-2">AI-powered hashtags per platform</p>
      </div>
      <HashtagToolView />
    </>
  );
}
