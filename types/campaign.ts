export type CampaignStatus = "active" | "archived";

export interface Campaign {
  id: number;
  user_id: number;
  name: string;
  description: string | null;
  status: CampaignStatus;
  created_at: string | null;
}

export interface CreateCampaignPayload {
  name: string;
  description?: string;
  status?: CampaignStatus;
}

export type UpdateCampaignPayload = Partial<CreateCampaignPayload>;
