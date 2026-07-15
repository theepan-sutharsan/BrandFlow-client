import type { ContentRequest } from "./content-request";
import type { ScheduledPost } from "./scheduled-post";

export interface DashboardCounts {
  total_requests: number;
  requests_by_status: Record<string, number>;
  items_by_status: Record<string, number>;
  upcoming_posts: number;
  published_posts: number;
}

export interface Dashboard {
  counts: DashboardCounts;
  recent_requests: ContentRequest[];
  upcoming_posts: ScheduledPost[];
  published_posts: ScheduledPost[];
}
