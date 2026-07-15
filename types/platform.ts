export interface Platform {
  id: number;
  name: string;
  slug: string;
  max_length: number;
  hashtag_limit: number;
  is_active: boolean;
  created_at: string | null;
}

export interface CreatePlatformPayload {
  name: string;
  slug: string;
  max_length: number;
  hashtag_limit: number;
  is_active?: boolean;
}

export type UpdatePlatformPayload = Partial<CreatePlatformPayload>;
