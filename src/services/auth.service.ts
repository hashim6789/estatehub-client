import { apiClient } from "@/src/configs";
import { AUTH_ENDPOINTS } from "../constants";
import { RegisterRequest, LoginRequest, AuthUser } from "../types/auth.type";

export async function registerUser(payload: RegisterRequest): Promise<AuthUser> {
  const data = await apiClient<{ user: AuthUser }>(AUTH_ENDPOINTS.REGISTER, "POST", payload);
  return data.user;
}

export async function loginUser(payload: LoginRequest): Promise<AuthUser> {
  const data = await apiClient<{ user: AuthUser }>(AUTH_ENDPOINTS.LOGIN, "POST", payload);
  return data.user;
}

export async function getMe(): Promise<AuthUser> {
  const data = await apiClient<{ user: AuthUser }>(AUTH_ENDPOINTS.ME, "GET");
  return data.user;
}

export async function logoutUser(): Promise<void> {
  await apiClient<null>(AUTH_ENDPOINTS.LOGOUT, "POST");
}
