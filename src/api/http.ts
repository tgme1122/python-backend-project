import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";
import { tokenStorage } from "../auth/tokenStorage";
import { apiRefresh } from "./auth.api";

const API_URL = import.meta.env.VITE_API_URL as string;

export const plainHttp = axios.create({
  baseURL: API_URL,
});

export const http = axios.create({
  baseURL: API_URL,
});

// 1) Request: access token qo‘shish
http.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const access = tokenStorage.getAccess();
  if (access) {
    config.headers.Authorization = `Bearer ${access}`;
  }
  return config;
});

// 2) Response: 401 bo‘lsa refresh qilib qayta yuborish (queue bilan)
let isRefreshing = false;
let pendingQueue: Array<(token: string | null) => void> = [];

function resolveQueue(token: string | null) {
  pendingQueue.forEach((cb) => cb(token));
  pendingQueue = [];
}

http.interceptors.response.use(
  (res) => res,
  async (error: AxiosError) => {
    const original = error.config as (InternalAxiosRequestConfig & { _retry?: boolean }) | undefined;

    // Agar config yo‘q bo‘lsa
    if (!original) throw error;

    // Refresh endpointga kelgan 401 bo‘lsa (yoki retry bo‘lsa) qayta urinamiz deb o‘tirmaymiz
    const status = error.response?.status;

    if (status !== 401) throw error;
    if (original._retry) throw error;

    // refresh token bo‘lmasa -> logout
    const refresh = tokenStorage.getRefresh();
    if (!refresh) {
      tokenStorage.clear();
      throw error;
    }

    // Queue logic:
    if (isRefreshing) {
      // refresh ketayotgan bo‘lsa shu request kutadi
      return new Promise((resolve, reject) => {
        pendingQueue.push((newToken) => {
          if (!newToken) return reject(error);
          original.headers.Authorization = `Bearer ${newToken}`;
          resolve(http(original));
        });
      });
    }

    original._retry = true;
    isRefreshing = true;

    try {
      const refreshed = await apiRefresh(refresh);
      const newAccess = refreshed.access_token;

      tokenStorage.setAccess(newAccess);

      resolveQueue(newAccess);

      original.headers.Authorization = `Bearer ${newAccess}`;
      return http(original);
    } catch (e) {
      // refresh ham ishlamasa -> tokenlarni o‘chirib, requestni fail qilamiz
      tokenStorage.clear();
      resolveQueue(null);
      throw e;
    } finally {
      isRefreshing = false;
    }
  }
);
