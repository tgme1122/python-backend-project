import type { TokenPair, RefreshResponse } from "../type/auth";
import { http, plainHttp } from "./http";

export async function apiLogin(email: string, password: string): Promise<TokenPair> {
  const { data } = await plainHttp.post<TokenPair>("/auth/login", { email, password });
  return data;
}

export async function apiRefresh(refresh_token: string): Promise<RefreshResponse> {
  const { data } = await plainHttp.post<RefreshResponse>("/auth/refresh", { refresh_token });
  return data;
}

export async function apiLogout(): Promise<void> {
  // logout requires access token (handled by http instance)
  await http.post("/auth/logout");
}
