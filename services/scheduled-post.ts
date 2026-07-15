import { apiClient } from "@/lib/api-client";
import type {
  CreateScheduledPostPayload,
  ScheduledPost,
  UpdateScheduledPostPayload,
} from "@/types/scheduled-post";

export interface ScheduledPostFilters {
  status?: string;
  from?: string;
  to?: string;
}

export async function getMyScheduledPosts(filters?: ScheduledPostFilters) {
  const { data } = await apiClient.get<{ scheduled_posts: ScheduledPost[] }>(
    "/api/scheduled-posts/my",
    { params: filters }
  );
  return data.scheduled_posts;
}

export async function getScheduledPosts() {
  const { data } = await apiClient.get<{ scheduled_posts: ScheduledPost[] }>(
    "/api/scheduled-posts"
  );
  return data.scheduled_posts;
}

export async function getScheduledPost(id: number) {
  const { data } = await apiClient.get<{ scheduled_post: ScheduledPost }>(
    `/api/scheduled-posts/${id}`
  );
  return data.scheduled_post;
}

export async function createScheduledPost(payload: CreateScheduledPostPayload) {
  const { data } = await apiClient.post<{ message: string; scheduled_post: ScheduledPost }>(
    "/api/scheduled-posts",
    payload
  );
  return data;
}

export async function updateScheduledPost(id: number, payload: UpdateScheduledPostPayload) {
  const { data } = await apiClient.put<{ message: string; scheduled_post: ScheduledPost }>(
    `/api/scheduled-posts/${id}`,
    payload
  );
  return data;
}

export async function cancelScheduledPost(id: number) {
  const { data } = await apiClient.patch<{ message: string; scheduled_post: ScheduledPost }>(
    `/api/scheduled-posts/${id}/cancel`
  );
  return data;
}

export async function dispatchScheduledPost(id: number) {
  const { data } = await apiClient.post<{ message: string; scheduled_post: ScheduledPost }>(
    `/api/scheduled-posts/${id}/dispatch`
  );
  return data;
}

export async function deleteScheduledPost(id: number) {
  const { data } = await apiClient.delete<{ message: string }>(
    `/api/scheduled-posts/${id}`
  );
  return data;
}
