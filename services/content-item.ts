import { apiClient } from "@/lib/api-client";
import type { ContentItem, UpdateContentItemPayload } from "@/types/content-item";

export interface ContentItemFilters {
  platform_id?: string;
  status?: string;
  campaign_id?: string;
}

export async function getContentItems(filters?: ContentItemFilters) {
  const { data } = await apiClient.get<{ content_items: ContentItem[] }>(
    "/api/content-items",
    { params: filters }
  );
  return data.content_items;
}

export async function getContentItem(id: number) {
  const { data } = await apiClient.get<{ content_item: ContentItem }>(
    `/api/content-items/${id}`
  );
  return data.content_item;
}

export async function updateContentItem(id: number, payload: UpdateContentItemPayload) {
  const { data } = await apiClient.put<{ message: string; content_item: ContentItem }>(
    `/api/content-items/${id}`,
    payload
  );
  return data;
}

export async function approveContentItem(id: number) {
  const { data } = await apiClient.patch<{ message: string; content_item: ContentItem }>(
    `/api/content-items/${id}/approve`
  );
  return data;
}

export async function rejectContentItem(id: number) {
  const { data } = await apiClient.patch<{ message: string; content_item: ContentItem }>(
    `/api/content-items/${id}/reject`
  );
  return data;
}

export async function deleteContentItem(id: number) {
  const { data } = await apiClient.delete<{ message: string }>(
    `/api/content-items/${id}`
  );
  return data;
}
