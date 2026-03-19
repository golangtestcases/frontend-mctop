import type { ServerCard, ServerFilterState } from "@/lib/types";

type SearchParamValue = string | string[] | undefined;

type SortBy = ServerFilterState["sortBy"];
type ModdedMode = ServerFilterState["moddedMode"];
type PremiumMode = ServerFilterState["premiumMode"];
type CrackedMode = ServerFilterState["crackedMode"];

export interface CatalogState {
  query: string;
  sortBy: SortBy;
  page: number;
  selectedModes: string[];
  selectedVersions: string[];
  selectedCategories: string[];
  country: string;
  language: string;
  minOnline: number;
  onlyOnline: boolean;
  moddedMode: ModdedMode;
  premiumMode: PremiumMode;
  crackedMode: CrackedMode;
}

const DEFAULT_STATE: CatalogState = {
  query: "",
  sortBy: "trending",
  page: 1,
  selectedModes: [],
  selectedVersions: [],
  selectedCategories: [],
  country: "",
  language: "",
  minOnline: 0,
  onlyOnline: false,
  moddedMode: "any",
  premiumMode: "any",
  crackedMode: "any",
};

function firstValue(value: SearchParamValue): string | undefined {
  if (Array.isArray(value)) {
    return value[0];
  }

  return value;
}

function toList(value: SearchParamValue): string[] {
  const values = Array.isArray(value) ? value : value ? [value] : [];
  const splitValues = values.flatMap((entry) => entry.split(","));
  return [...new Set(splitValues.map((entry) => entry.trim()).filter(Boolean))];
}

function parseNumber(value: SearchParamValue, fallback: number): number {
  const raw = firstValue(value);
  if (!raw) {
    return fallback;
  }

  const parsed = Number.parseInt(raw, 10);
  if (Number.isNaN(parsed) || parsed < 0) {
    return fallback;
  }

  return parsed;
}

function parseSort(value: SearchParamValue): SortBy {
  const raw = firstValue(value);
  if (
    raw === "trending" ||
    raw === "votes" ||
    raw === "online" ||
    raw === "newest"
  ) {
    return raw;
  }

  return DEFAULT_STATE.sortBy;
}

function parseModdedMode(value: SearchParamValue): ModdedMode {
  const raw = firstValue(value);
  if (raw === "modded" || raw === "vanilla") {
    return raw;
  }

  return "any";
}

function parsePremiumMode(value: SearchParamValue): PremiumMode {
  const raw = firstValue(value);
  if (raw === "premium" || raw === "standard") {
    return raw;
  }

  return "any";
}

function parseCrackedMode(value: SearchParamValue): CrackedMode {
  const raw = firstValue(value);
  if (raw === "cracked" || raw === "licensed") {
    return raw;
  }

  return "any";
}

export function parseCatalogState(
  searchParams: Record<string, SearchParamValue>,
): CatalogState {
  return {
    query: firstValue(searchParams.q)?.trim() ?? DEFAULT_STATE.query,
    sortBy: parseSort(searchParams.sort),
    page: Math.max(parseNumber(searchParams.page, DEFAULT_STATE.page), 1),
    selectedModes: toList(searchParams.mode),
    selectedVersions: toList(searchParams.version),
    selectedCategories: toList(searchParams.category),
    country: firstValue(searchParams.country) ?? "",
    language: firstValue(searchParams.language) ?? "",
    minOnline: parseNumber(searchParams.minOnline, DEFAULT_STATE.minOnline),
    onlyOnline:
      firstValue(searchParams.online) === "1" ||
      firstValue(searchParams.online) === "true",
    moddedMode: parseModdedMode(searchParams.modded),
    premiumMode: parsePremiumMode(searchParams.premium),
    crackedMode: parseCrackedMode(searchParams.cracked),
  };
}

export function toServerFilters(state: CatalogState): Partial<ServerFilterState> {
  return {
    query: state.query,
    sortBy: state.sortBy,
    selectedModes: state.selectedModes,
    selectedVersions: state.selectedVersions,
    selectedCategories: state.selectedCategories,
    countries: state.country ? [state.country] : [],
    languages: state.language ? [state.language] : [],
    minOnline: state.minOnline,
    onlyOnline: state.onlyOnline,
    moddedMode: state.moddedMode,
    premiumMode: state.premiumMode,
    crackedMode: state.crackedMode,
  };
}

export function buildCatalogSearchParams(
  state: CatalogState,
  overrides: Partial<CatalogState> = {},
): URLSearchParams {
  const merged: CatalogState = {
    ...state,
    ...overrides,
  };

  const params = new URLSearchParams();

  if (merged.query) {
    params.set("q", merged.query);
  }

  if (merged.sortBy !== DEFAULT_STATE.sortBy) {
    params.set("sort", merged.sortBy);
  }

  if (merged.page > 1) {
    params.set("page", String(merged.page));
  }

  if (merged.minOnline > 0) {
    params.set("minOnline", String(merged.minOnline));
  }

  if (merged.onlyOnline) {
    params.set("online", "1");
  }

  if (merged.country) {
    params.set("country", merged.country);
  }

  if (merged.language) {
    params.set("language", merged.language);
  }

  if (merged.moddedMode !== DEFAULT_STATE.moddedMode) {
    params.set("modded", merged.moddedMode);
  }

  if (merged.premiumMode !== DEFAULT_STATE.premiumMode) {
    params.set("premium", merged.premiumMode);
  }

  if (merged.crackedMode !== DEFAULT_STATE.crackedMode) {
    params.set("cracked", merged.crackedMode);
  }

  merged.selectedModes.forEach((mode) => params.append("mode", mode));
  merged.selectedVersions.forEach((version) => params.append("version", version));
  merged.selectedCategories.forEach((category) => params.append("category", category));

  return params;
}

export interface CatalogPageSlice {
  items: ServerCard[];
  totalItems: number;
  totalPages: number;
  page: number;
}

export function paginateCatalog(
  cards: ServerCard[],
  page: number,
  pageSize: number,
): CatalogPageSlice {
  const totalItems = cards.length;
  const totalPages = Math.max(Math.ceil(totalItems / pageSize), 1);
  const safePage = Math.min(Math.max(page, 1), totalPages);
  const start = (safePage - 1) * pageSize;
  const end = start + pageSize;

  return {
    items: cards.slice(start, end),
    totalItems,
    totalPages,
    page: safePage,
  };
}
