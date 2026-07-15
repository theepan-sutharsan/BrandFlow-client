import { apiClient } from "@/lib/api-client";
import type {
  Campaign,
  CreateCampaignPayload,
  UpdateCampaignPayload,
} from "@/types/campaign";

export interface CampaignFilters {
  status?: string;
}

export async function getCampaigns(filters?: CampaignFilters) {
  const { data } = await apiClient.get<{ campaigns: Campaign[] }>("/api/campaigns", {
    params: filters,
  });
  return data.campaigns;
}

export async function getCampaign(id: number) {
  const { data } = await apiClient.get<{ campaign: Campaign }>(`/api/campaigns/${id}`);
  return data.campaign;
}

export async function createCampaign(payload: CreateCampaignPayload) {
  const { data } = await apiClient.post<{ message: string; campaign: Campaign }>(
    "/api/campaigns",
    payload
  );
  return data;
}

export async function updateCampaign(id: number, payload: UpdateCampaignPayload) {
  const { data } = await apiClient.put<{ message: string; campaign: Campaign }>(
    `/api/campaigns/${id}`,
    payload
  );
  return data;
}

export async function archiveCampaign(id: number) {
  const { data } = await apiClient.patch<{ message: string; campaign: Campaign }>(
    `/api/campaigns/${id}/archive`
  );
  return data;
}

export async function deleteCampaign(id: number) {
  const { data } = await apiClient.delete<{ message: string }>(`/api/campaigns/${id}`);
  return data;
}
