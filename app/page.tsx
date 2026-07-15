import Link from "next/link";
import { ArrowRight, Calendar, Sparkles, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <header className="border-b">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <span className="text-xl font-bold text-primary">BrandFlow</span>
          <div className="flex gap-2">
            <Button variant="ghost" asChild>
              <Link href="/auth/login">Log in</Link>
            </Button>
            <Button asChild>
              <Link href="/auth/register">Get started</Link>
            </Button>
          </div>
        </div>
      </header>

      <main>
        <section className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight max-w-3xl mx-auto">
            AI-powered content for every social platform
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            Generate captions, scripts, and ad copy in English, Tamil, or bilingual.
            Review variants per platform, schedule posts, and auto-publish with n8n.
          </p>
          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/auth/register">
                Start creating <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/auth/login">Sign in</Link>
            </Button>
          </div>
        </section>

        <section className="container mx-auto px-4 pb-20 grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader>
              <Sparkles className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Multi-platform generation</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              One topic becomes tailored variants for Instagram, LinkedIn, Facebook, and more — respecting each platform&apos;s limits.
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <Wand2 className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Brand voice presets</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              Save tone, language, and style samples so every generation matches your brand.
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <Calendar className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Schedule & publish</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              Approve variants, schedule publish times, and let n8n agents dispatch to your channels.
            </CardContent>
          </Card>
        </section>
      </main>

      <footer className="border-t py-8 text-center text-sm text-muted-foreground">
        BrandFlow — AI Content & Social Media Generator
      </footer>
    </div>
  );
}
