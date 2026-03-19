import type {
  Category,
  Mode,
  ServerCard,
  ServerDetails,
  ServerFilterState,
  VersionTag,
} from "@/lib/types";

export interface ServerTaxonomy {
  categories: Category[];
  modes: Mode[];
  versions: VersionTag[];
  countries: string[];
  languages: string[];
}

export interface ServersApi {
  // Нужна ручка для "получения карточек серверов каталога с фильтрами". В сервисе "Servers".
  getServerCards(filters?: Partial<ServerFilterState>): Promise<ServerCard[]>;
  // Нужна ручка для "получения детальной страницы сервера по slug". В сервисе "Servers".
  getServerDetails(slug: string): Promise<ServerDetails | null>;
  // Нужна ручка для "получения справочников фильтров каталога". В сервисе "Servers".
  getServerTaxonomy(): Promise<ServerTaxonomy>;

  // Нужна ручка для "загрузки и выдачи публичных URL медиа сервера (banner/card cover/screenshots)". В сервисе "Media".
  // TODO: Добавить методы uploadServerMedia(...) и/или createMediaAsset(...) после появления backend-контракта.
}
