import type { Platform } from "./platform";
import type { ContentRequest } from "./content-request";

export type ContentItemStatus = "draft" | "approved" | "rejected";

export interface ContentItem {
  id: number;
  content_request_id: number;
  platform_id: number;
  body: string;
  hashtags: string | null;
  status: ContentItemStatus;
  version: number;
  created_at: string | null;
  platform?: Platform;
  content_request?: ContentRequest;
}

export interface UpdateContentItemPayload {
  body?: string;
  hashtags?: string;
}
