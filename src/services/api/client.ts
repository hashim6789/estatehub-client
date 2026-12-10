import axios, { AxiosError, type AxiosRequestConfig } from "axios";
import { API_BASE_URL, API_ENDPOINTS, SHARED_MESSAGES } from "@/src/constants";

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
  API_ENDPOINTS.AUTH.LOGIN,
  API_ENDPOINTS.AUTH.REGISTER,
  API_ENDPOINTS.AUTH.REFRESH,
] as const;

export async function apiClient<T>(path: string, options: RequestInit = {}, retry = true): Promise<T> {
  const method = (options.method || "GET").toUpperCase();
  const config: AxiosRequestConfig = {
    url: path,
    method,
    data: options.body ? JSON.parse(String(options.body)) : undefined,
  };

  try {
    const res = await api.request<ApiResponse<T>>(config);
    return res.data.data as T;
  } catch (err) {
    const error = err as AxiosError<ApiResponse<T>>;
    const status = error.response?.status ?? 0;

    if (status === 401 && retry && !AUTH_SKIP_REFRESH.includes(path as (typeof AUTH_SKIP_REFRESH)[number])) {
      try {
        await api.post<ApiResponse<null>>(API_ENDPOINTS.AUTH.REFRESH);
        const res = await api.request<ApiResponse<T>>(config);
        return res.data.data as T;
      } catch {
        // fall through to original error handling
      }
    }

    const message =
      error.response?.data?.error ||
      error.response?.data?.message ||
      SHARED_MESSAGES.REQUEST_FAILED;
    throw new ApiError(message, status || 500);
  }
}
