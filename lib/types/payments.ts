export type DashboardInvoiceStatus = "paid" | "pending" | "overdue";

export interface DashboardInvoice {
  id: string;
  serverId: string;
  serverName: string;
  description: string;
  amountUsd: number;
  issuedAt: string;
  dueAt: string;
  paidAt?: string;
  status: DashboardInvoiceStatus;
}

export type DashboardCampaignStatus = "active" | "paused" | "ended";

export type DashboardCampaignChannel = "homepage" | "catalog" | "details";

export interface DashboardPromotionCampaign {
  id: string;
  serverId: string;
  serverName: string;
  name: string;
  status: DashboardCampaignStatus;
  channel: DashboardCampaignChannel;
  dailyBudgetUsd: number;
  spentUsd: number;
  startedAt: string;
  endsAt?: string;
}

export interface DashboardPaymentsOverview {
  monthSpendUsd: number;
  pendingInvoicesUsd: number;
  paidInvoicesCount: number;
  activeCampaignsCount: number;
}
