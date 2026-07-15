import type { ContentItem } from "./content-item";

export type ScheduledPostStatus =
  | "queued"
  | "dispatched"
  | "published"
  | "failed"
  | "cancelled";

export interface ScheduledPost {
  id: number;
  content_item_id: number;
  scheduled_at: string;
  status: ScheduledPostStatus;
  n8n_execution_id: string | null;
  published_url: string | null;
  error_message: string | null;
  published_at: string | null;
  created_at: string | null;
  content_item?: ContentItem;
}

export interface CreateScheduledPostPayload {
  content_item_id: number;
  scheduled_at: string;
}

export interface UpdateScheduledPostPayload {
  scheduled_at: string;
}
