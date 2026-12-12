import axios, { AxiosError, type AxiosRequestConfig } from "axios";
import { API_BASE_URL, AUTH_ENDPOINTS, SHARED_MESSAGES } from "@/src/constants";

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

type ApiResponse<T> = { data: T; message?: string; error?: string };

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

const AUTH_SKIP_REFRESH = [
  AUTH_ENDPOINTS.LOGIN,
  AUTH_ENDPOINTS.REGISTER,
  AUTH_ENDPOINTS.ME,
  AUTH_ENDPOINTS.REFRESH,
] as const;

/** Fired when the refresh token is gone too, so AuthProvider can clear the session. */
export const AUTH_EXPIRED_EVENT = "auth:expired";

let refreshPromise: Promise<void> | null = null;

/** Single-flight refresh: concurrent 401s share one in-flight refresh request. */
const refreshSessionOnce = (): Promise<void> => {
  if (!refreshPromise) {
    refreshPromise = api
      .post<ApiResponse<null>>(AUTH_ENDPOINTS.REFRESH)
      .then(() => undefined)
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
};

const toApiError = (error: AxiosError<ApiResponse<unknown>>): ApiError => {
  const status = error.response?.status ?? 0;
  const message =
    error.response?.data?.error ||
    error.response?.data?.message ||
    SHARED_MESSAGES.REQUEST_FAILED;
  return new ApiError(message, status || 500);
};

export async function apiClient<T>(path: string, method: string, payload?: unknown, retry = true): Promise<T> {
  const isForm = typeof FormData !== "undefined" && payload instanceof FormData;
  const config: AxiosRequestConfig = {
    url: path,
    method,
    data: payload,
    headers: isForm ? { "Content-Type": undefined } : undefined,
  };

  try {
    const res = await api.request<ApiResponse<T>>(config);
    return res.data.data as T;
  } catch (err) {
    const error = err as AxiosError<ApiResponse<T>>;
    const status = error.response?.status ?? 0;

    if (status === 401 && retry && !AUTH_SKIP_REFRESH.includes(path as (typeof AUTH_SKIP_REFRESH)[number])) {
      let refreshed = false;
      try {
        await refreshSessionOnce();
        refreshed = true;
        const res = await api.request<ApiResponse<T>>(config);
        return res.data.data as T;
      } catch (retryErr) {
        if (refreshed) {
          // Refresh worked but the retried request failed — surface THAT error.
          throw toApiError(retryErr as AxiosError<ApiResponse<unknown>>);
        }
        // Refresh itself failed: the session is really gone.
        if (typeof window !== "undefined") {
          window.dispatchEvent(new Event(AUTH_EXPIRED_EVENT));
        }
      }
    }

    throw toApiError(error);
  }
}
