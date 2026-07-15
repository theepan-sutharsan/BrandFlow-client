import { apiClient } from "./api-client";

export async function downloadBlob(url: string, filename: string) {
  const res = await apiClient.get(url, { responseType: "blob" });
  const href = URL.createObjectURL(res.data);
  const a = document.createElement("a");
  a.href = href;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(href);
}

export async function uploadCsv(url: string, file: File) {
  const formData = new FormData();
  formData.append("file", file);
  const res = await apiClient.post(url, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data as {
    created: number;
    skipped: number;
    errors: { row: number; message: string }[];
  };
}
