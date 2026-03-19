import type { User } from "@/lib/types";

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  username: string;
  email: string;
  password: string;
}

export interface AuthApi {
  // Нужна ручка для "получения текущего пользователя по сессии". В сервисе "Auth".
  getSessionUser(): Promise<User | null>;
  // Нужна ручка для "входа пользователя". В сервисе "Auth".
  login(payload: LoginPayload): Promise<{ success: boolean }>;
  // Нужна ручка для "регистрации пользователя". В сервисе "Auth".
  register(payload: RegisterPayload): Promise<{ success: boolean }>;
  // Нужна ручка для "выхода пользователя и завершения сессии". В сервисе "Auth".
  logout(): Promise<{ success: boolean }>;
}
