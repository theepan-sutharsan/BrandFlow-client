import { ScriptToCaptionsView } from "@/sections/tools/tools-views";

export default function ScriptToCaptionsPage() {
  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight">Script to Captions</h1>
        <p className="text-muted-foreground mt-2">Convert long-form scripts into platform captions</p>
      </div>
      <ScriptToCaptionsView />
    </>
  );
}
