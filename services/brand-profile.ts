import { apiClient } from "@/lib/api-client";
import type {
  BrandProfile,
  CreateBrandProfilePayload,
  UpdateBrandProfilePayload,
} from "@/types/brand-profile";

export async function getBrandProfiles() {
  const { data } = await apiClient.get<{ brand_profiles: BrandProfile[] }>(
    "/api/brand-profiles"
  );
  return data.brand_profiles;
}

export async function getBrandProfile(id: number) {
  const { data } = await apiClient.get<{ brand_profile: BrandProfile }>(
    `/api/brand-profiles/${id}`
  );
  return data.brand_profile;
}

export async function createBrandProfile(payload: CreateBrandProfilePayload) {
  const { data } = await apiClient.post<{ message: string; brand_profile: BrandProfile }>(
    "/api/brand-profiles",
    payload
  );
  return data;
}

export async function updateBrandProfile(id: number, payload: UpdateBrandProfilePayload) {
  const { data } = await apiClient.put<{ message: string; brand_profile: BrandProfile }>(
    `/api/brand-profiles/${id}`,
    payload
  );
  return data;
}

export async function setDefaultBrandProfile(id: number) {
  const { data } = await apiClient.patch<{ message: string; brand_profile: BrandProfile }>(
    `/api/brand-profiles/${id}/default`
  );
  return data;
}

export async function deleteBrandProfile(id: number) {
  const { data } = await apiClient.delete<{ message: string }>(
    `/api/brand-profiles/${id}`
  );
  return data;
}

export async function importBrandProfilesCsv(file: File) {
  const formData = new FormData();
  formData.append("file", file);
  const { data } = await apiClient.post("/api/brand-profiles/import", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
}
