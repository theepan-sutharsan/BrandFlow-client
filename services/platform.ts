import { apiClient } from "@/lib/api-client";
import type {
  CreatePlatformPayload,
  Platform,
  UpdatePlatformPayload,
} from "@/types/platform";

export interface PlatformFilters {
  q?: string;
  active?: string;
}

export async function getPlatforms(filters?: PlatformFilters) {
  const { data } = await apiClient.get<{ platforms: Platform[] }>("/api/platforms", {
    params: filters,
  });
  return data.platforms;
}

export async function getPlatform(id: number) {
  const { data } = await apiClient.get<{ platform: Platform }>(`/api/platforms/${id}`);
  return data.platform;
}

export async function createPlatform(payload: CreatePlatformPayload) {
  const { data } = await apiClient.post<{ message: string; platform: Platform }>(
    "/api/platforms",
    payload
  );
  return data;
}

export async function updatePlatform(id: number, payload: UpdatePlatformPayload) {
  const { data } = await apiClient.put<{ message: string; platform: Platform }>(
    `/api/platforms/${id}`,
    payload
  );
  return data;
}

export async function deletePlatform(id: number) {
  const { data } = await apiClient.delete<{ message: string }>(`/api/platforms/${id}`);
  return data;
}

export async function importPlatformsCsv(file: File) {
  const formData = new FormData();
  formData.append("file", file);
  const { data } = await apiClient.post("/api/platforms/import", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
}
