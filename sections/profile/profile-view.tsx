"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { getApiErrorMessage } from "@/lib/api-client";
import { useAuth } from "@/providers/auth-provider";

const schema = z.object({
  fullName: z.string().min(1, "Name is required"),
  bio: z.string().optional(),
  avatarUrl: z.string().optional(),
  preferredLanguage: z.enum(["english", "tamil", "bilingual"]),
});

type FormValues = z.infer<typeof schema>;

export function ProfileView() {
  const { user, updateProfile } = useAuth();
  const [saving, setSaving] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: user?.full_name ?? "",
      bio: user?.bio ?? "",
      avatarUrl: user?.avatar_url ?? "",
      preferredLanguage: user?.preferred_language ?? "english",
    },
  });

  useEffect(() => {
    if (user) {
      form.reset({
        fullName: user.full_name,
        bio: user.bio ?? "",
        avatarUrl: user.avatar_url ?? "",
        preferredLanguage: user.preferred_language,
      });
    }
  }, [user, form]);

  const onSubmit = async (values: FormValues) => {
    setSaving(true);
    try {
      await updateProfile({
        full_name: values.fullName,
        bio: values.bio,
        avatar_url: values.avatarUrl,
        preferred_language: values.preferredLanguage,
      });
      toast.success("Profile updated");
    } catch (e) {
      toast.error(getApiErrorMessage(e));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card className="max-w-xl">
      <CardHeader>
        <CardTitle>Your Profile</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label>Email</Label>
            <Input value={user?.email ?? ""} disabled />
          </div>
          <div className="space-y-2">
            <Label htmlFor="fullName">Full name</Label>
            <Input id="fullName" {...form.register("fullName")} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="bio">Bio</Label>
            <Textarea id="bio" {...form.register("bio")} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="avatarUrl">Avatar URL</Label>
            <Input id="avatarUrl" {...form.register("avatarUrl")} />
          </div>
          <div className="space-y-2">
            <Label>Preferred language</Label>
            <Select
              value={form.watch("preferredLanguage")}
              onValueChange={(v) =>
                form.setValue("preferredLanguage", v as FormValues["preferredLanguage"])
              }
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
          <Button type="submit" disabled={saving}>
            {saving ? "Saving…" : "Save changes"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
