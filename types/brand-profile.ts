import type { PreferredLanguage } from "./user";

export type BrandTone =
  | "professional"
  | "casual"
  | "humorous"
  | "inspirational"
  | "persuasive";

export interface BrandProfile {
  id: number;
  user_id: number;
  name: string;
  tone: BrandTone;
  default_language: PreferredLanguage;
  description: string | null;
  sample_text: string | null;
  is_default: boolean;
  created_at: string | null;
}

export interface CreateBrandProfilePayload {
  name: string;
  tone: BrandTone;
  default_language: PreferredLanguage;
  description?: string;
  sample_text?: string;
  is_default?: boolean;
}

export type UpdateBrandProfilePayload = Partial<CreateBrandProfilePayload>;
