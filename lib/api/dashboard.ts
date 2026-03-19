import type {
  DashboardInvoice,
  DashboardPaymentsOverview,
  DashboardPromotionCampaign,
  DashboardServer,
  DashboardSummary,
} from "@/lib/types";

export interface DashboardApi {
  // Нужна ручка для "получения сводных метрик кабинета". В сервисе "Dashboard".
  getSummary(userId: string): Promise<DashboardSummary>;
  // Нужна ручка для "получения списка серверов владельца". В сервисе "Dashboard".
  getOwnedServers(userId: string): Promise<DashboardServer[]>;
  // Нужна ручка для "получения карточки сервера владельца по id". В сервисе "Dashboard".
  getOwnedServerById(
    userId: string,
    serverId: string,
  ): Promise<DashboardServer | null>;
  // Нужна ручка для "получения платежной сводки кабинета". В сервисе "Billing".
  getPaymentsOverview(userId: string): Promise<DashboardPaymentsOverview>;
  // Нужна ручка для "получения списка инвойсов владельца". В сервисе "Billing".
  getInvoices(userId: string): Promise<DashboardInvoice[]>;
  // Нужна ручка для "получения промо-кампаний владельца". В сервисе "Billing".
  getPromotionCampaigns(userId: string): Promise<DashboardPromotionCampaign[]>;

  // Нужна ручка для "сохранения изменений формы редактирования сервера (брендинг/медиа/подача/видимость)". В сервисе "Dashboard".
  // TODO: Добавить метод updateOwnedServer(...) после появления backend-контракта.
}
