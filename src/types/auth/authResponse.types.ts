export interface AuthUser {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  role: "USER" | "ADMIN";
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  data: { user: AuthUser };
  message: string;
}

export interface MessageResponse {
  data: null;
  message: string;
}
