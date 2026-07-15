import { apiClient } from "@/lib/api-client";
import type {
  AuthResponse,
  LoginPayload,
  RegisterPayload,
  UpdateProfilePayload,
  User,
} from "@/types/user";

export async function register(payload: RegisterPayload) {
  const { data } = await apiClient.post<AuthResponse>("/api/auth/register", payload);
  return data;
}

export async function login(payload: LoginPayload) {
  const { data } = await apiClient.post<AuthResponse>("/api/auth/login", payload);
  return data;
}

export async function logout() {
  const { data } = await apiClient.post<{ message: string }>("/api/auth/logout");
  return data;
}

export async function getProfile() {
  const { data } = await apiClient.get<{ user: User }>("/api/auth/profile");
  return data.user;
}

export async function updateProfile(payload: UpdateProfilePayload) {
  const { data } = await apiClient.put<{ message: string; user: User }>(
    "/api/auth/profile",
    payload
  );
  return data;
}
