import { apiClient } from "@/lib/api-client";
import type { ContentRequest, GeneratePayload } from "@/types/content-request";

export interface ContentRequestFilters {
  campaign_id?: string;
  content_type?: string;
  status?: string;
}

export async function getContentRequests(filters?: ContentRequestFilters) {
  const { data } = await apiClient.get<{ content_requests: ContentRequest[] }>(
    "/api/content-requests",
    { params: filters }
  );
  return data.content_requests;
}

export async function getContentRequest(id: number) {
  const { data } = await apiClient.get<{ content_request: ContentRequest }>(
    `/api/content-requests/${id}`
  );
  return data.content_request;
}

export async function deleteContentRequest(id: number) {
  const { data } = await apiClient.delete<{ message: string }>(
    `/api/content-requests/${id}`
  );
  return data;
}

export async function generateContentRequest(id: number) {
  const { data } = await apiClient.post<{
    message: string;
    content_request: ContentRequest;
  }>(`/api/content-requests/${id}/generate`);
  return data;
}

export async function regenerateContentRequest(id: number) {
  const { data } = await apiClient.post<{
    message: string;
    content_request: ContentRequest;
  }>(`/api/content-requests/${id}/regenerate`);
  return data;
}

export async function importContentRequestsCsv(file: File) {
  const formData = new FormData();
  formData.append("file", file);
  const { data } = await apiClient.post("/api/content-requests/import", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
}

export async function generateContent(payload: GeneratePayload) {
  const { data } = await apiClient.post<{
    message: string;
    content_request: ContentRequest;
  }>("/api/generate", payload);
  return data;
}
