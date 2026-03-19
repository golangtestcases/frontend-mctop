import type { Mode, ServerCustomization } from "@/lib/types/server";

export interface DashboardServer {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  status: "online" | "degraded" | "offline";
  online: number;
  maxOnline: number;
  votes: number;
  votesToday: number;
  votesThisMonth: number;
  trendingScore: number;
  isModded: boolean;
  isPremium: boolean;
  isCracked: boolean;
  country: string;
  language: string;
  modes: Mode[];
  averageRating: number;
  pendingReports: number;
  nextVoteResetAt: string;
  lastSyncAt: string;
  customization: ServerCustomization;
}

export interface DashboardSummary {
  totalServers: number;
  totalVotesToday: number;
  totalVotesThisMonth: number;
  averageRank: number;
  unresolvedReports: number;
  activeCampaigns: number;
}
