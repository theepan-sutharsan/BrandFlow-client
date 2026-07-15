import { apiClient } from "@/lib/api-client";
import type { User } from "@/types/user";

export interface UserFilters {
  q?: string;
  role?: string;
  status?: string;
}

export interface UpdateUserPayload {
  full_name?: string;
  bio?: string;
  avatar_url?: string;
  preferred_language?: string;
  role?: string;
}

export async function getUsers(filters?: UserFilters) {
  const { data } = await apiClient.get<{ users: User[] }>("/api/users", {
    params: filters,
  });
  return data.users;
}

export async function getUser(id: number) {
  const { data } = await apiClient.get<{ user: User }>(`/api/users/${id}`);
  return data.user;
}

export async function updateUser(id: number, payload: UpdateUserPayload) {
  const { data } = await apiClient.put<{ message: string; user: User }>(
    `/api/users/${id}`,
    payload
  );
  return data;
}

export async function patchUserStatus(id: number, is_active: boolean) {
  const { data } = await apiClient.patch<{ message: string; user: User }>(
    `/api/users/${id}/status`,
    { is_active }
  );
  return data;
}

export async function deleteUser(id: number) {
  const { data } = await apiClient.delete<{ message: string }>(`/api/users/${id}`);
  return data;
}

export async function importUsersCsv(file: File) {
  const formData = new FormData();
  formData.append("file", file);
  const { data } = await apiClient.post("/api/users/import", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
}
