"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { getApiErrorMessage } from "@/lib/api-client";
import { scriptToCaptions, suggestHashtags } from "@/services/tools";
import { getPlatforms } from "@/services/platform";
import type { Platform } from "@/types/platform";

export function ScriptToCaptionsView() {
  const router = useRouter();
  const [platforms, setPlatforms] = useState<Platform[]>([]);
  const [selected, setSelected] = useState<number[]>([]);
  const [sourceText, setSourceText] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getPlatforms({ active: "true" })
      .then(setPlatforms)
      .catch((e) => toast.error(getApiErrorMessage(e)));
  }, []);

  const toggle = (id: number) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleSubmit = async () => {
    if (!sourceText.trim() || selected.length === 0) {
      toast.error("Enter script text and select platforms");
      return;
    }
    setLoading(true);
    try {
      const res = await scriptToCaptions({
        source_text: sourceText,
        platform_ids: selected,
      });
      toast.success("Captions generated");
      router.push(`/content/${res.content_request.id}`);
    } catch (e) {
      toast.error(getApiErrorMessage(e));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="max-w-2xl">
      <CardHeader>
        <CardTitle>Script → Captions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label>Source script</Label>
          <Textarea
            value={sourceText}
            onChange={(e) => setSourceText(e.target.value)}
            rows={8}
            placeholder="Paste your video script here…"
          />
        </div>
        <div className="space-y-2">
          <Label>Target platforms</Label>
          <div className="grid gap-2 sm:grid-cols-2">
            {platforms.map((p) => (
              <label key={p.id} className="flex items-center gap-2 rounded border p-2 cursor-pointer">
                <Checkbox checked={selected.includes(p.id)} onCheckedChange={() => toggle(p.id)} />
                {p.name}
              </label>
            ))}
          </div>
        </div>
        <Button onClick={handleSubmit} disabled={loading}>
          {loading ? "Converting…" : "Convert to captions"}
        </Button>
      </CardContent>
    </Card>
  );
}

export function HashtagToolView() {
  const [platforms, setPlatforms] = useState<Platform[]>([]);
  const [selected, setSelected] = useState<number[]>([]);
  const [topic, setTopic] = useState("");
  const [suggestions, setSuggestions] = useState<{ platform_slug: string; body: string; hashtags: string }[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getPlatforms({ active: "true" })
      .then(setPlatforms)
      .catch((e) => toast.error(getApiErrorMessage(e)));
  }, []);

  const toggle = (id: number) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleSubmit = async () => {
    if (!topic.trim() || selected.length === 0) {
      toast.error("Enter topic and select platforms");
      return;
    }
    setLoading(true);
    try {
      const res = await suggestHashtags({ topic, platform_ids: selected });
      setSuggestions(res.suggestions);
      toast.success("Suggestions ready");
    } catch (e) {
      toast.error(getApiErrorMessage(e));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Hashtag & SEO Suggester</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Topic</Label>
            <input
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Diwali silk saree sale"
            />
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {platforms.map((p) => (
              <label key={p.id} className="flex items-center gap-2 rounded border p-2 cursor-pointer">
                <Checkbox checked={selected.includes(p.id)} onCheckedChange={() => toggle(p.id)} />
                {p.name}
              </label>
            ))}
          </div>
          <Button onClick={handleSubmit} disabled={loading}>
            {loading ? "Generating…" : "Suggest hashtags"}
          </Button>
        </CardContent>
      </Card>

      {suggestions.length > 0 && (
        <div className="grid gap-4">
          {suggestions.map((s) => (
            <Card key={s.platform_slug}>
              <CardHeader>
                <CardTitle className="text-base capitalize">{s.platform_slug}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm whitespace-pre-wrap">{s.hashtags || s.body}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
