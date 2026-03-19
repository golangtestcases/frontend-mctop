import type { DashboardApi } from "@/lib/api/dashboard";
import {
  dashboardServerOperationalMetrics,
  dashboardSummary,
} from "@/lib/mock/dashboard";
import { dashboardInvoices, dashboardPromotionCampaigns } from "@/lib/mock/payments";
import { serverDetailsCatalog } from "@/lib/mock/servers";
import { simulateLatency } from "@/lib/mock/helpers";
import type {
  DashboardInvoice,
  DashboardPromotionCampaign,
  DashboardServer,
} from "@/lib/types";

function getOwnedServerIds(userId: string): Set<string> {
  return new Set(
    serverDetailsCatalog
      .filter((server) => server.ownerId === userId)
      .map((server) => server.id),
  );
}

const operationalByServerId = new Map(
  dashboardServerOperationalMetrics.map((metrics) => [metrics.id, metrics]),
);

function toDashboardServer(serverId: string): DashboardServer | null {
  const server = serverDetailsCatalog.find((item) => item.id === serverId);
  if (!server) {
    return null;
  }

  const metrics = operationalByServerId.get(serverId);

  return {
    id: server.id,
    slug: server.slug,
    name: server.name,
    shortDescription: server.shortDescription,
    status: metrics?.status ?? (server.online > 0 ? "online" : "offline"),
    online: metrics?.online ?? server.online,
    maxOnline: metrics?.maxOnline ?? server.maxOnline,
    votes: server.votes,
    votesToday: metrics?.votesToday ?? 0,
    votesThisMonth: metrics?.votesThisMonth ?? server.votes,
    trendingScore: server.trendingScore,
    isModded: server.isModded,
    isPremium: server.isPremium,
    isCracked: server.isCracked,
    country: server.country,
    language: server.language,
    modes: server.modes,
    averageRating: metrics?.averageRating ?? 0,
    pendingReports: metrics?.pendingReports ?? 0,
    nextVoteResetAt: metrics?.nextVoteResetAt ?? new Date().toISOString(),
    lastSyncAt: metrics?.lastSyncAt ?? server.updatedAt,
    customization: server.customization,
  };
}

function getOwnedDashboardServers(userId: string): DashboardServer[] {
  const ownedServerIds = getOwnedServerIds(userId);

  return Array.from(ownedServerIds)
    .map((serverId) => toDashboardServer(serverId))
    .filter((server): server is DashboardServer => Boolean(server))
    .sort((left, right) => right.votesThisMonth - left.votesThisMonth);
}

function sortInvoicesByIssueDate(items: DashboardInvoice[]): DashboardInvoice[] {
  return [...items].sort((left, right) => right.issuedAt.localeCompare(left.issuedAt));
}

function sortCampaignsByStartDate(
  items: DashboardPromotionCampaign[],
): DashboardPromotionCampaign[] {
  return [...items].sort((left, right) => right.startedAt.localeCompare(left.startedAt));
}

function getOwnedInvoices(userId: string): DashboardInvoice[] {
  const ownedServerIds = getOwnedServerIds(userId);
  return sortInvoicesByIssueDate(
    dashboardInvoices.filter((invoice) => ownedServerIds.has(invoice.serverId)),
  );
}

function getOwnedCampaigns(userId: string): DashboardPromotionCampaign[] {
  const ownedServerIds = getOwnedServerIds(userId);
  return sortCampaignsByStartDate(
    dashboardPromotionCampaigns.filter((campaign) => ownedServerIds.has(campaign.serverId)),
  );
}

export function createMockDashboardApi(): DashboardApi {
  return {
    async getSummary(userId) {
      await simulateLatency();
      const ownedServers = getOwnedDashboardServers(userId);

      if (!ownedServers.length) {
        return {
          ...dashboardSummary,
          totalServers: 0,
          totalVotesToday: 0,
          totalVotesThisMonth: 0,
          unresolvedReports: 0,
        };
      }

      return {
        totalServers: ownedServers.length,
        totalVotesToday: ownedServers.reduce(
          (total, server) => total + server.votesToday,
          0,
        ),
        totalVotesThisMonth: ownedServers.reduce(
          (total, server) => total + server.votesThisMonth,
          0,
        ),
        averageRank: dashboardSummary.averageRank,
        unresolvedReports: ownedServers.reduce(
          (total, server) => total + server.pendingReports,
          0,
        ),
        activeCampaigns: getOwnedCampaigns(userId).filter(
          (campaign) => campaign.status === "active",
        ).length,
      };
    },
    async getOwnedServers(userId) {
      await simulateLatency();
      return getOwnedDashboardServers(userId);
    },
    async getOwnedServerById(userId, serverId) {
      await simulateLatency();
      const ownedServerIds = getOwnedServerIds(userId);
      if (!ownedServerIds.has(serverId)) {
        return null;
      }

      return toDashboardServer(serverId);
    },
    async getPaymentsOverview(userId) {
      await simulateLatency();
      const invoices = getOwnedInvoices(userId);
      const campaigns = getOwnedCampaigns(userId);
      const currentMonthKey = new Date().toISOString().slice(0, 7);

      return {
        monthSpendUsd: invoices
          .filter(
            (invoice) =>
              invoice.status === "paid" &&
              (invoice.paidAt ?? invoice.issuedAt).startsWith(currentMonthKey),
          )
          .reduce((total, invoice) => total + invoice.amountUsd, 0),
        pendingInvoicesUsd: invoices
          .filter((invoice) => invoice.status === "pending" || invoice.status === "overdue")
          .reduce((total, invoice) => total + invoice.amountUsd, 0),
        paidInvoicesCount: invoices.filter((invoice) => invoice.status === "paid").length,
        activeCampaignsCount: campaigns.filter((campaign) => campaign.status === "active").length,
      };
    },
    async getInvoices(userId) {
      await simulateLatency();
      return getOwnedInvoices(userId);
    },
    async getPromotionCampaigns(userId) {
      await simulateLatency();
      return getOwnedCampaigns(userId);
    },
  };
}
