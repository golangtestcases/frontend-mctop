import type { DashboardSummary } from "@/lib/types";

export interface DashboardServerOperationalMetrics {
  id: string;
  status: "online" | "degraded" | "offline";
  online: number;
  maxOnline: number;
  votesToday: number;
  votesThisMonth: number;
  averageRating: number;
  pendingReports: number;
  nextVoteResetAt: string;
  lastSyncAt: string;
}

export const dashboardServerOperationalMetrics: DashboardServerOperationalMetrics[] = [
  {
    id: "srv_aurora",
    status: "online",
    online: 842,
    maxOnline: 2400,
    votesToday: 173,
    votesThisMonth: 2764,
    averageRating: 4.8,
    pendingReports: 2,
    nextVoteResetAt: "2026-03-19T00:00:00.000Z",
    lastSyncAt: "2026-03-18T10:40:00.000Z",
  },
  {
    id: "srv_emerald",
    status: "online",
    online: 391,
    maxOnline: 1400,
    votesToday: 88,
    votesThisMonth: 1318,
    averageRating: 4.5,
    pendingReports: 1,
    nextVoteResetAt: "2026-03-19T00:00:00.000Z",
    lastSyncAt: "2026-03-18T10:41:00.000Z",
  },
  {
    id: "srv_skylabs",
    status: "degraded",
    online: 512,
    maxOnline: 1600,
    votesToday: 124,
    votesThisMonth: 1923,
    averageRating: 4.7,
    pendingReports: 4,
    nextVoteResetAt: "2026-03-19T00:00:00.000Z",
    lastSyncAt: "2026-03-18T10:35:00.000Z",
  },
];

export const dashboardSummary: DashboardSummary = {
  totalServers: dashboardServerOperationalMetrics.length,
  totalVotesToday: dashboardServerOperationalMetrics.reduce(
    (total, server) => total + server.votesToday,
    0,
  ),
  totalVotesThisMonth: dashboardServerOperationalMetrics.reduce(
    (total, server) => total + server.votesThisMonth,
    0,
  ),
  averageRank: 14,
  unresolvedReports: dashboardServerOperationalMetrics.reduce(
    (total, server) => total + server.pendingReports,
    0,
  ),
  activeCampaigns: 2,
};
