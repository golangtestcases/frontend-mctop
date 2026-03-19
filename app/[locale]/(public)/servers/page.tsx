import Link from "next/link";
import type { Metadata } from "next";
import { CatalogActiveFilters, type ActiveFilterChip } from "@/components/servers/catalog-active-filters";
import { CatalogFilterPanel } from "@/components/servers/catalog-filter-panel";
import { CatalogPagination } from "@/components/servers/catalog-pagination";
import { ServerCard } from "@/components/servers/server-card";
import { PageHeader } from "@/components/layout/page-header";
import { PublicSection } from "@/components/layout/public-section";
import { EmptyState } from "@/components/ui/empty-state";
import { api } from "@/lib/api/client";
import { getPublicCopy } from "@/lib/content/public-copy";
import { ROUTES } from "@/lib/constants/routes";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { localizePath } from "@/lib/i18n/locale";
import { getLocaleFromParams } from "@/lib/i18n/server";
import {
  buildCatalogSearchParams,
  paginateCatalog,
  parseCatalogState,
  toServerFilters,
  type CatalogState,
} from "@/lib/servers/catalog";
import type { Category, Mode, VersionTag } from "@/lib/types";
import { buildMetadata } from "@/lib/utils/metadata";

const PAGE_SIZE = 9;

type SearchParamsInput = Record<string, string | string[] | undefined>;

interface ServersPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<SearchParamsInput>;
}

interface ChipContext {
  state: CatalogState;
  copy: ReturnType<typeof getPublicCopy>["catalog"];
  basePath: string;
  modes: Mode[];
  versions: VersionTag[];
  categories: Category[];
}

function buildCatalogHref(
  basePath: string,
  state: CatalogState,
  overrides: Partial<CatalogState> = {},
): string {
  const searchParams = buildCatalogSearchParams(state, overrides);
  const query = searchParams.toString();
  return query ? `${basePath}?${query}` : basePath;
}

function getActiveFilterChips({
  state,
  copy,
  basePath,
  modes,
  versions,
  categories,
}: ChipContext): ActiveFilterChip[] {
  const chips: ActiveFilterChip[] = [];
  const modeMap = new Map(modes.map((mode) => [mode.id, mode.label]));
  const versionMap = new Map(versions.map((version) => [version.id, version.value]));
  const categoryMap = new Map(categories.map((category) => [category.id, category.label]));

  if (state.query) {
    chips.push({
      key: "q",
      label: `${copy.searchLabel}: ${state.query}`,
      href: buildCatalogHref(basePath, state, { query: "", page: 1 }),
    });
  }

  if (state.country) {
    chips.push({
      key: "country",
      label: `${copy.countryLabel}: ${state.country}`,
      href: buildCatalogHref(basePath, state, { country: "", page: 1 }),
    });
  }

  if (state.language) {
    chips.push({
      key: "language",
      label: `${copy.languageLabel}: ${state.language.toUpperCase()}`,
      href: buildCatalogHref(basePath, state, { language: "", page: 1 }),
    });
  }

  if (state.minOnline > 0) {
    chips.push({
      key: "minOnline",
      label: `${copy.minOnlineLabel}: ${state.minOnline}`,
      href: buildCatalogHref(basePath, state, { minOnline: 0, page: 1 }),
    });
  }

  if (state.onlyOnline) {
    chips.push({
      key: "online",
      label: copy.onlineOnlyLabel,
      href: buildCatalogHref(basePath, state, { onlyOnline: false, page: 1 }),
    });
  }

  if (state.moddedMode !== "any") {
    chips.push({
      key: "modded",
      label:
        state.moddedMode === "modded" ? copy.moddedOnly : copy.vanillaOnly,
      href: buildCatalogHref(basePath, state, { moddedMode: "any", page: 1 }),
    });
  }

  if (state.crackedMode !== "any") {
    chips.push({
      key: "cracked",
      label:
        state.crackedMode === "cracked" ? copy.crackedOnly : copy.licensedOnly,
      href: buildCatalogHref(basePath, state, { crackedMode: "any", page: 1 }),
    });
  }

  if (state.premiumMode !== "any") {
    chips.push({
      key: "premium",
      label:
        state.premiumMode === "premium" ? copy.premiumOnly : copy.standardOnly,
      href: buildCatalogHref(basePath, state, { premiumMode: "any", page: 1 }),
    });
  }

  state.selectedModes.forEach((modeId) => {
    chips.push({
      key: `mode-${modeId}`,
      label: `${copy.modeLabel}: ${modeMap.get(modeId) ?? modeId}`,
      href: buildCatalogHref(basePath, state, {
        selectedModes: state.selectedModes.filter((value) => value !== modeId),
        page: 1,
      }),
    });
  });

  state.selectedVersions.forEach((versionId) => {
    chips.push({
      key: `version-${versionId}`,
      label: `${copy.versionLabel}: ${versionMap.get(versionId) ?? versionId}`,
      href: buildCatalogHref(basePath, state, {
        selectedVersions: state.selectedVersions.filter((value) => value !== versionId),
        page: 1,
      }),
    });
  });

  state.selectedCategories.forEach((categoryId) => {
    chips.push({
      key: `category-${categoryId}`,
      label: `${copy.categoryLabel}: ${categoryMap.get(categoryId) ?? categoryId}`,
      href: buildCatalogHref(basePath, state, {
        selectedCategories: state.selectedCategories.filter((value) => value !== categoryId),
        page: 1,
      }),
    });
  });

  return chips;
}

export async function generateMetadata({ params }: ServersPageProps): Promise<Metadata> {
  const locale = await getLocaleFromParams(params);
  const dictionary = await getDictionary(locale);
  const publicCopy = getPublicCopy(locale);

  return buildMetadata({
    title: dictionary.navigation.servers,
    description: publicCopy.catalog.filtersDescription,
    path: ROUTES.servers,
    locale,
  });
}

export default async function ServersPage({
  params,
  searchParams,
}: ServersPageProps) {
  const locale = await getLocaleFromParams(params);
  const dictionary = await getDictionary(locale);
  const publicCopy = getPublicCopy(locale);
  const state = parseCatalogState(await searchParams);
  const basePath = localizePath(ROUTES.servers, locale);

  const [taxonomy, filteredServers] = await Promise.all([
    api.servers.getServerTaxonomy(),
    api.servers.getServerCards(toServerFilters(state)),
  ]);

  const pagination = paginateCatalog(filteredServers, state.page, PAGE_SIZE);
  const stateForLinks: CatalogState = { ...state, page: pagination.page };

  const chips = getActiveFilterChips({
    state: stateForLinks,
    copy: publicCopy.catalog,
    basePath,
    modes: taxonomy.modes,
    versions: taxonomy.versions,
    categories: taxonomy.categories,
  });

  const pageHref = (pageNumber: number) =>
    buildCatalogHref(basePath, stateForLinks, { page: pageNumber });

  return (
    <PublicSection>
      <PageHeader
        eyebrow={dictionary.servers.pageEyebrow}
        title={dictionary.servers.pageTitle}
        description={publicCopy.catalog.filtersDescription}
      />

      <CatalogFilterPanel
        actionPath={basePath}
        resetPath={basePath}
        state={stateForLinks}
        copy={publicCopy.catalog}
        modes={taxonomy.modes}
        versions={taxonomy.versions}
        categories={taxonomy.categories}
        countries={taxonomy.countries}
        languages={taxonomy.languages}
        className="mb-4"
      />

      <CatalogActiveFilters
        chips={chips}
        clearHref={basePath}
        copy={publicCopy.catalog}
      />

      <div className="mb-4 mt-4 flex flex-wrap items-center justify-between gap-2 text-sm">
        <p className="text-foreground/65">
          {pagination.totalItems} {publicCopy.catalog.resultsLabel}
        </p>
        <Link href={basePath} className="text-brand hover:text-brand/80">
          {publicCopy.catalog.clearAll}
        </Link>
      </div>

      {pagination.items.length ? (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {pagination.items.map((server, index) => (
              <ServerCard
                key={server.id}
                server={server}
                locale={locale}
                dictionary={dictionary}
                rank={(pagination.page - 1) * PAGE_SIZE + index + 1}
              />
            ))}
          </div>

          <CatalogPagination
            page={pagination.page}
            totalPages={pagination.totalPages}
            hrefForPage={pageHref}
            copy={publicCopy.catalog}
          />
        </>
      ) : (
        <EmptyState
          title={dictionary.servers.emptyTitle}
          description={dictionary.servers.emptyDescription}
          action={
            <Link
              href={basePath}
              className="inline-flex rounded-md border border-brand/30 bg-brand/15 px-4 py-2 text-sm font-medium text-brand hover:bg-brand/25"
            >
              {publicCopy.catalog.resetFilters}
            </Link>
          }
        />
      )}
    </PublicSection>
  );
}
