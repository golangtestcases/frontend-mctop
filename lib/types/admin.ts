export type AdminReviewRisk = "low" | "medium" | "high";

export type AdminReviewStatus = "pending" | "needs_changes" | "escalated";

export interface AdminServerReview {
  id: string;
  serverId: string;
  serverName: string;
  slug: string;
  ownerName: string;
  submittedAt: string;
  flaggedReports: number;
  risk: AdminReviewRisk;
  status: AdminReviewStatus;
  notesCount: number;
}

export interface AdminQueueSummary {
  pendingReviews: number;
  escalatedReviews: number;
  averageWaitHours: number;
  flaggedReports: number;
}
