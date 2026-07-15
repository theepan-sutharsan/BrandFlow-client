import { apiClient } from "@/lib/api-client";
import type { Dashboard } from "@/types/dashboard";

export async function getDashboard() {
  const { data } = await apiClient.get<{ dashboard: Dashboard }>("/api/me/dashboard");
  return data.dashboard;
}
