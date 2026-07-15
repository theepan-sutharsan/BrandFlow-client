"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getApiErrorMessage } from "@/lib/api-client";
import { getBrandProfiles } from "@/services/brand-profile";
import { getCampaigns } from "@/services/campaign";
import { generateContent } from "@/services/content-request";
import { getPlatforms } from "@/services/platform";
import type { BrandProfile } from "@/types/brand-profile";
import type { Campaign } from "@/types/campaign";
import type { Platform } from "@/types/platform";

const schema = z.object({
  topic: z.string().min(1, "Topic is required"),
  contentType: z.enum(["caption", "script", "ad_copy", "blog_post", "hashtags"]),
  language: z.enum(["english", "tamil", "bilingual"]),
  brandProfileId: z.string().optional(),
  campaignId: z.string().optional(),
  platformIds: z.array(z.number()).min(1, "Select at least one platform"),
});

type FormValues = z.infer<typeof schema>;

export function GenerateWizardView() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [platforms, setPlatforms] = useState<Platform[]>([]);
  const [brandProfiles, setBrandProfiles] = useState<BrandProfile[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      topic: "",
      contentType: "caption",
      language: "english",
      platformIds: [],
    },
  });

  useEffect(() => {
    Promise.all([
      getPlatforms({ active: "true" }),
      getBrandProfiles(),
      getCampaigns({ status: "active" }),
    ])
      .then(([p, bp, c]) => {
        setPlatforms(p);
        setBrandProfiles(bp);
        setCampaigns(c);
        const defaultBp = bp.find((b) => b.is_default);
        if (defaultBp) form.setValue("brandProfileId", String(defaultBp.id));
      })
      .catch((e) => toast.error(getApiErrorMessage(e)));
  }, [form]);

  const togglePlatform = (id: number) => {
    const current = form.getValues("platformIds");
    if (current.includes(id)) {
      form.setValue(
        "platformIds",
        current.filter((x) => x !== id)
      );
    } else {
      form.setValue("platformIds", [...current, id]);
    }
  };

  const onSubmit = async (values: FormValues) => {
    setSubmitting(true);
    try {
      const res = await generateContent({
        topic: values.topic,
        content_type: values.contentType,
        platform_ids: values.platformIds,
        language: values.language,
        brand_profile_id: values.brandProfileId
          ? Number(values.brandProfileId)
          : undefined,
        campaign_id: values.campaignId ? Number(values.campaignId) : undefined,
      });
      toast.success("Content generated!");
      router.push(`/content/${res.content_request.id}`);
    } catch (e) {
      toast.error(getApiErrorMessage(e));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="max-w-2xl space-y-6">
      <div className="flex gap-2 mb-6">
        {[1, 2, 3, 4].map((s) => (
          <div
            key={s}
            className={`h-2 flex-1 rounded-full ${step >= s ? "bg-primary" : "bg-muted"}`}
          />
        ))}
      </div>

      {step === 1 && (
        <Card>
          <CardHeader>
            <CardTitle>Step 1 — Topic</CardTitle>
            <CardDescription>What should we generate content about?</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="topic">Topic / product / keyword</Label>
              <Input id="topic" placeholder="Diwali sale — 30% off silk sarees" {...form.register("topic")} />
              {form.formState.errors.topic && (
                <p className="text-sm text-destructive">{form.formState.errors.topic.message}</p>
              )}
            </div>
            <Button type="button" onClick={() => setStep(2)}>
              Next
            </Button>
          </CardContent>
        </Card>
      )}

      {step === 2 && (
        <Card>
          <CardHeader>
            <CardTitle>Step 2 — Content type</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Select
              value={form.watch("contentType")}
              onValueChange={(v) => form.setValue("contentType", v as FormValues["contentType"])}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="caption">Caption</SelectItem>
                <SelectItem value="script">Script</SelectItem>
                <SelectItem value="ad_copy">Ad copy</SelectItem>
                <SelectItem value="blog_post">Blog post</SelectItem>
                <SelectItem value="hashtags">Hashtags</SelectItem>
              </SelectContent>
            </Select>
            <div className="flex gap-2">
              <Button type="button" variant="outline" onClick={() => setStep(1)}>
                Back
              </Button>
              <Button type="button" onClick={() => setStep(3)}>
                Next
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 3 && (
        <Card>
          <CardHeader>
            <CardTitle>Step 3 — Platforms</CardTitle>
            <CardDescription>Select one or more target platforms</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              {platforms.map((p) => (
                <label
                  key={p.id}
                  className="flex items-center gap-3 rounded-md border p-3 cursor-pointer hover:bg-muted/50"
                >
                  <Checkbox
                    checked={form.watch("platformIds").includes(p.id)}
                    onCheckedChange={() => togglePlatform(p.id)}
                  />
                  <div>
                    <p className="font-medium">{p.name}</p>
                    <p className="text-xs text-muted-foreground">
                      Max {p.max_length} chars · {p.hashtag_limit} hashtags
                    </p>
                  </div>
                </label>
              ))}
            </div>
            {form.formState.errors.platformIds && (
              <p className="text-sm text-destructive">{form.formState.errors.platformIds.message}</p>
            )}
            <div className="flex gap-2">
              <Button type="button" variant="outline" onClick={() => setStep(2)}>
                Back
              </Button>
              <Button type="button" onClick={() => setStep(4)}>
                Next
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 4 && (
        <Card>
          <CardHeader>
            <CardTitle>Step 4 — Language & brand</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Language</Label>
              <Select
                value={form.watch("language")}
                onValueChange={(v) => form.setValue("language", v as FormValues["language"])}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="english">English</SelectItem>
                  <SelectItem value="tamil">Tamil</SelectItem>
                  <SelectItem value="bilingual">Bilingual</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Brand profile (optional)</Label>
              <Select
                value={form.watch("brandProfileId") ?? "none"}
                onValueChange={(v) =>
                  form.setValue("brandProfileId", v === "none" ? undefined : v)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="None" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">None</SelectItem>
                  {brandProfiles.map((bp) => (
                    <SelectItem key={bp.id} value={String(bp.id)}>
                      {bp.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Campaign (optional)</Label>
              <Select
                value={form.watch("campaignId") ?? "none"}
                onValueChange={(v) =>
                  form.setValue("campaignId", v === "none" ? undefined : v)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="None" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">None</SelectItem>
                  {campaigns.map((c) => (
                    <SelectItem key={c.id} value={String(c.id)}>
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-2">
              <Button type="button" variant="outline" onClick={() => setStep(3)}>
                Back
              </Button>
              <Button type="submit" disabled={submitting}>
                {submitting ? "Generating…" : "Generate content"}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </form>
  );
}
