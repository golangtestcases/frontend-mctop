import type { AdminApi } from "@/lib/api/admin";
import type { AuthApi } from "@/lib/api/auth";
import type { DashboardApi } from "@/lib/api/dashboard";
import type { ServersApi } from "@/lib/api/servers";
import type { VotesApi } from "@/lib/api/votes";
import { createMockAdminApi } from "@/lib/mock/adapters/admin-adapter";
import { createMockAuthApi } from "@/lib/mock/adapters/auth-adapter";
import { createMockDashboardApi } from "@/lib/mock/adapters/dashboard-adapter";
import { createMockServersApi } from "@/lib/mock/adapters/servers-adapter";
import { createMockVotesApi } from "@/lib/mock/adapters/votes-adapter";

export interface ApiClient {
  servers: ServersApi;
  auth: AuthApi;
  dashboard: DashboardApi;
  admin: AdminApi;
  votes: VotesApi;
}

export const api: ApiClient = {
  servers: createMockServersApi(),
  auth: createMockAuthApi(),
  dashboard: createMockDashboardApi(),
  admin: createMockAdminApi(),
  votes: createMockVotesApi(),
};
