import { GenerateWizardView } from "@/sections/generate/generate-wizard-view";

export default function GeneratePage() {
  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight">Generate Content</h1>
        <p className="text-muted-foreground mt-2">Create platform-ready content with Claude AI</p>
      </div>
      <GenerateWizardView />
    </>
  );
}
