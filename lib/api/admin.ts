import type { AdminQueueSummary, AdminServerReview } from "@/lib/types";

export interface AdminApi {
  // Нужна ручка для "получения сводки очереди модерации". В сервисе "Admin".
  getQueueSummary(): Promise<AdminQueueSummary>;
  // Нужна ручка для "получения очереди серверов на модерацию". В сервисе "Admin".
  getServerReviewQueue(): Promise<AdminServerReview[]>;
}
