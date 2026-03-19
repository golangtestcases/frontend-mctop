import type { ServersApi } from "@/lib/api/servers";
import { categories, modes, serverCards, serverDetailsCatalog, versions } from "@/lib/mock";
import { simulateLatency } from "@/lib/mock/helpers";
import type { ServerCard, ServerFilterState } from "@/lib/types";

function applyFilters(
  cards: ServerCard[],
  filters?: Partial<ServerFilterState>,
): ServerCard[] {
  if (!filters) {
    return cards;
  }

  return cards.filter((card) => {
    if (filters.query) {
      const query = filters.query.toLowerCase();
      const searchTarget = [
        card.name,
        card.shortDescription,
        card.customization.branding.promoLine,
        card.customization.branding.badgeText,
        card.country,
        card.language,
        card.modes.map((mode) => mode.label).join(" "),
        card.versions.map((version) => version.value).join(" "),
      ]
        .join(" ")
        .toLowerCase();
      if (!searchTarget.includes(query)) {
        return false;
      }
    }

    if (filters.onlyOnline && card.online <= 0) {
      return false;
    }

    if (filters.minOnline && card.online < filters.minOnline) {
      return false;
    }

    if (filters.premiumMode === "premium" && !card.isPremium) {
      return false;
    }

    if (filters.premiumMode === "standard" && card.isPremium) {
      return false;
    }

    if (filters.includePremium === false && card.isPremium) {
      return false;
    }

    if (filters.crackedMode === "cracked" && !card.isCracked) {
      return false;
    }

    if (filters.crackedMode === "licensed" && card.isCracked) {
      return false;
    }

    if (filters.includeCracked === false && card.isCracked) {
      return false;
    }

    if (filters.moddedMode === "modded" && !card.isModded) {
      return false;
    }

    if (filters.moddedMode === "vanilla" && card.isModded) {
      return false;
    }

    if (filters.includeModded === false && card.isModded) {
      return false;
    }

    if (filters.selectedVersions?.length) {
      const versionIds = card.versions.map((version) => version.id);
      if (!filters.selectedVersions.some((id) => versionIds.includes(id))) {
        return false;
      }
    }

    if (filters.selectedModes?.length) {
      const modeIds = card.modes.map((mode) => mode.id);
      if (!filters.selectedModes.some((id) => modeIds.includes(id))) {
        return false;
      }
    }

    if (filters.selectedCategories?.length) {
      const categoryIds = card.categories.map((category) => category.id);
      if (!filters.selectedCategories.some((id) => categoryIds.includes(id))) {
        return false;
      }
    }

    if (filters.countries?.length && !filters.countries.includes(card.country)) {
      return false;
    }

    if (filters.languages?.length && !filters.languages.includes(card.language)) {
      return false;
    }

    return true;
  });
}

function sortCards(
  cards: ServerCard[],
  sortBy: ServerFilterState["sortBy"] = "trending",
): ServerCard[] {
  const sorted = [...cards];

  sorted.sort((left, right) => {
    if (sortBy === "votes") {
      return right.votes - left.votes;
    }

    if (sortBy === "online") {
      return right.online - left.online;
    }

    if (sortBy === "newest") {
      const leftCreatedAt =
        serverDetailsCatalog.find((server) => server.id === left.id)?.createdAt ?? "";
      const rightCreatedAt =
        serverDetailsCatalog.find((server) => server.id === right.id)?.createdAt ?? "";
      return rightCreatedAt.localeCompare(leftCreatedAt);
    }

    return right.trendingScore - left.trendingScore;
  });

  return sorted;
}

export function createMockServersApi(): ServersApi {
  return {
    async getServerCards(filters) {
      await simulateLatency();
      const filtered = applyFilters(serverCards, filters);
      return sortCards(filtered, filters?.sortBy);
    },
    async getServerDetails(slug) {
      await simulateLatency();
      return serverDetailsCatalog.find((server) => server.slug === slug) ?? null;
    },
    async getServerTaxonomy() {
      await simulateLatency();
      return {
        categories,
        modes,
        versions,
        countries: [...new Set(serverCards.map((server) => server.country))].sort(),
        languages: [...new Set(serverCards.map((server) => server.language))].sort(),
      };
    },
  };
}
