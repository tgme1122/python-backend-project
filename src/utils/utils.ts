const API_URL = (import.meta.env.VITE_API_URL as string).replace(/\/+$/, "");

export function toMediaUrl(path?: string | null) {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${API_URL}${p}`;
}
