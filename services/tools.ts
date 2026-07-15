import { apiClient } from "@/lib/api-client";
import type { ContentRequest } from "@/types/content-request";
import type { PreferredLanguage } from "@/types/user";

export interface ScriptToCaptionsPayload {
  source_text: string;
  platform_ids: number[];
  language?: PreferredLanguage;
  brand_profile_id?: number;
  campaign_id?: number;
}

export interface HashtagToolPayload {
  topic: string;
  platform_ids: number[];
  language?: PreferredLanguage;
}

export async function scriptToCaptions(payload: ScriptToCaptionsPayload) {
  const { data } = await apiClient.post<{
    message: string;
    content_request: ContentRequest;
  }>("/api/tools/script-to-captions", payload);
  return data;
}

export async function suggestHashtags(payload: HashtagToolPayload) {
  const { data } = await apiClient.post<{
    suggestions: { platform_slug: string; body: string; hashtags: string }[];
  }>("/api/tools/hashtags", payload);
  return data;
}
