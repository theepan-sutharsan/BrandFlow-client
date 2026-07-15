export type UserRole = "admin" | "creator";
export type PreferredLanguage = "english" | "tamil" | "bilingual";

export interface User {
  id: number;
  email: string;
  role: UserRole;
  full_name: string;
  bio: string | null;
  avatar_url: string | null;
  preferred_language: PreferredLanguage;
  is_active: boolean;
  created_at: string | null;
}

export interface AuthResponse {
  message: string;
  access_token: string;
  user: User;
}

export interface RegisterPayload {
  email: string;
  password: string;
  full_name: string;
  preferred_language: PreferredLanguage;
  role?: UserRole;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface UpdateProfilePayload {
  full_name?: string;
  bio?: string;
  avatar_url?: string;
  preferred_language?: PreferredLanguage;
}
