import type { AuthApi, LoginPayload, RegisterPayload } from "@/lib/api/auth";
import {
  clearMockSessionUser,
  getMockSessionUser,
  persistMockSessionUser,
  registerMockUser,
  resolveMockUserFromLoginCredential,
} from "@/lib/mock/auth-session";
import { simulateLatency } from "@/lib/mock/helpers";

function hasValue(value: string): boolean {
  return value.trim().length > 0;
}

export function createMockAuthApi(): AuthApi {
  return {
    async getSessionUser() {
      await simulateLatency();
      return getMockSessionUser();
    },
    async login(payload: LoginPayload) {
      await simulateLatency();

      if (!hasValue(payload.email) || !hasValue(payload.password)) {
        return { success: false };
      }

      const sessionUser = resolveMockUserFromLoginCredential(payload.email);
      if (!sessionUser) {
        return { success: false };
      }

      persistMockSessionUser(sessionUser);

      return {
        success: true,
      };
    },
    async register(payload: RegisterPayload) {
      await simulateLatency();

      if (
        !hasValue(payload.username) ||
        !hasValue(payload.email) ||
        !hasValue(payload.password)
      ) {
        return { success: false };
      }

      const registeredUser = registerMockUser(payload.username, payload.email);
      return {
        success: Boolean(registeredUser),
      };
    },
    async logout() {
      await simulateLatency(80);
      clearMockSessionUser();
      return { success: true };
    },
  };
}
