import type { AdminApi } from "@/lib/api/admin";
import { adminServerReviewQueue } from "@/lib/mock/admin";
import { simulateLatency } from "@/lib/mock/helpers";

function sortQueueBySubmittedAt() {
  return [...adminServerReviewQueue].sort((left, right) =>
    right.submittedAt.localeCompare(left.submittedAt),
  );
}

export function createMockAdminApi(): AdminApi {
  return {
    async getQueueSummary() {
      await simulateLatency();
      const queue = sortQueueBySubmittedAt();

      if (!queue.length) {
        return {
          pendingReviews: 0,
          escalatedReviews: 0,
          averageWaitHours: 0,
          flaggedReports: 0,
        };
      }

      const now = Date.now();
      const totalWaitHours = queue.reduce((total, review) => {
        const waitMs = now - new Date(review.submittedAt).getTime();
        return total + Math.max(waitMs, 0) / (1000 * 60 * 60);
      }, 0);

      return {
        pendingReviews: queue.length,
        escalatedReviews: queue.filter((review) => review.status === "escalated").length,
        averageWaitHours: Math.round(totalWaitHours / queue.length),
        flaggedReports: queue.reduce((total, review) => total + review.flaggedReports, 0),
      };
    },
    async getServerReviewQueue() {
      await simulateLatency();
      return sortQueueBySubmittedAt();
    },
  };
}
