import type { PreferredLanguage } from "./user";
import type { ContentItem } from "./content-item";

export type ContentType =
  | "caption"
  | "script"
  | "ad_copy"
  | "blog_post"
  | "hashtags";

export type ContentRequestStatus = "pending" | "completed" | "failed";

export interface ContentRequest {
  id: number;
  user_id: number;
  campaign_id: number | null;
  brand_profile_id: number | null;
  topic: string;
  content_type: ContentType;
  language: PreferredLanguage;
  source_text: string | null;
  status: ContentRequestStatus;
  error_message: string | null;
  created_at: string | null;
  content_items?: ContentItem[];
}

export interface GeneratePayload {
  topic: string;
  content_type: ContentType;
  platform_ids: number[];
  language: PreferredLanguage;
  brand_profile_id?: number;
  campaign_id?: number;
  source_text?: string;
}
