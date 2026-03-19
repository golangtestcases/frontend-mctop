import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";
import type { LocalizedServerUiCopy } from "@/lib/content/public-copy";
import type { CatalogState } from "@/lib/servers/catalog";
import type { Category, Mode, VersionTag } from "@/lib/types";

interface CatalogFilterPanelProps {
  actionPath: string;
  resetPath: string;
  state: CatalogState;
  copy: LocalizedServerUiCopy["catalog"];
  modes: Mode[];
  versions: VersionTag[];
  categories: Category[];
  countries: string[];
  languages: string[];
  className?: string;
}

function FilterGroup({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border/70 bg-surface-2/45 p-3">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-foreground/60">
        {title}
      </p>
      {children}
    </div>
  );
}

export function CatalogFilterPanel({
  actionPath,
  resetPath,
  state,
  copy,
  modes,
  versions,
  categories,
  countries,
  languages,
  className,
}: CatalogFilterPanelProps) {
  return (
    <form
      action={actionPath}
      method="get"
      className={cn("space-y-4 rounded-xl border border-border/75 bg-surface-1/75 p-4", className)}
    >
      <div className="grid gap-3 lg:grid-cols-[2fr_1fr_1fr_auto]">
        <label className="space-y-1 text-sm">
          <span className="text-foreground/75">{copy.searchLabel}</span>
          <input
            type="search"
            name="q"
            defaultValue={state.query}
            placeholder={copy.searchPlaceholder}
            className="w-full rounded-md border border-border/70 bg-surface-2/75 px-3 py-2 text-sm text-foreground outline-none focus:border-brand/60"
          />
        </label>

        <label className="space-y-1 text-sm">
          <span className="text-foreground/75">{copy.sortLabel}</span>
          <select
            name="sort"
            defaultValue={state.sortBy}
            className="w-full rounded-md border border-border/70 bg-surface-2/75 px-3 py-2 text-sm text-foreground outline-none focus:border-brand/60"
          >
            <option value="trending">{copy.sortTrending}</option>
            <option value="votes">{copy.sortVotes}</option>
            <option value="online">{copy.sortOnline}</option>
            <option value="newest">{copy.sortNewest}</option>
          </select>
        </label>

        <label className="space-y-1 text-sm">
          <span className="text-foreground/75">{copy.minOnlineLabel}</span>
          <input
            type="number"
            min={0}
            name="minOnline"
            defaultValue={state.minOnline > 0 ? String(state.minOnline) : ""}
            className="w-full rounded-md border border-border/70 bg-surface-2/75 px-3 py-2 text-sm text-foreground outline-none focus:border-brand/60"
          />
        </label>

        <div className="flex items-end gap-2">
          <button
            type="submit"
            className="inline-flex h-10 items-center justify-center rounded-md border border-brand/40 bg-brand/20 px-4 text-sm font-medium text-brand hover:bg-brand/30"
          >
            {copy.applyFilters}
          </button>
          <Link
            href={resetPath}
            className="inline-flex h-10 items-center justify-center rounded-md border border-border/70 bg-surface-2/70 px-4 text-sm text-foreground/75 hover:text-foreground"
          >
            {copy.resetFilters}
          </Link>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        <FilterGroup title={copy.moddedLabel}>
          <div className="grid gap-1 text-sm text-foreground/80">
            <label className="inline-flex items-center gap-2">
              <input type="radio" name="modded" value="any" defaultChecked={state.moddedMode === "any"} />
              {copy.moddedAny}
            </label>
            <label className="inline-flex items-center gap-2">
              <input type="radio" name="modded" value="modded" defaultChecked={state.moddedMode === "modded"} />
              {copy.moddedOnly}
            </label>
            <label className="inline-flex items-center gap-2">
              <input type="radio" name="modded" value="vanilla" defaultChecked={state.moddedMode === "vanilla"} />
              {copy.vanillaOnly}
            </label>
          </div>
        </FilterGroup>

        <FilterGroup title={copy.crackedLabel}>
          <div className="grid gap-1 text-sm text-foreground/80">
            <label className="inline-flex items-center gap-2">
              <input type="radio" name="cracked" value="any" defaultChecked={state.crackedMode === "any"} />
              {copy.crackedAny}
            </label>
            <label className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="cracked"
                value="cracked"
                defaultChecked={state.crackedMode === "cracked"}
              />
              {copy.crackedOnly}
            </label>
            <label className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="cracked"
                value="licensed"
                defaultChecked={state.crackedMode === "licensed"}
              />
              {copy.licensedOnly}
            </label>
          </div>
        </FilterGroup>

        <FilterGroup title={copy.premiumLabel}>
          <div className="grid gap-1 text-sm text-foreground/80">
            <label className="inline-flex items-center gap-2">
              <input type="radio" name="premium" value="any" defaultChecked={state.premiumMode === "any"} />
              {copy.premiumAny}
            </label>
            <label className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="premium"
                value="premium"
                defaultChecked={state.premiumMode === "premium"}
              />
              {copy.premiumOnly}
            </label>
            <label className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="premium"
                value="standard"
                defaultChecked={state.premiumMode === "standard"}
              />
              {copy.standardOnly}
            </label>
          </div>
        </FilterGroup>

        <FilterGroup title={copy.onlineOnlyLabel}>
          <label className="inline-flex items-center gap-2 text-sm text-foreground/80">
            <input type="checkbox" name="online" value="1" defaultChecked={state.onlyOnline} />
            {copy.onlineOnlyLabel}
          </label>
        </FilterGroup>
      </div>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        <FilterGroup title={copy.countryLabel}>
          <select
            name="country"
            defaultValue={state.country}
            className="w-full rounded-md border border-border/70 bg-surface-1 px-3 py-2 text-sm text-foreground outline-none focus:border-brand/60"
          >
            <option value="">{copy.countryLabel}</option>
            {countries.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </FilterGroup>

        <FilterGroup title={copy.languageLabel}>
          <select
            name="language"
            defaultValue={state.language}
            className="w-full rounded-md border border-border/70 bg-surface-1 px-3 py-2 text-sm text-foreground outline-none focus:border-brand/60"
          >
            <option value="">{copy.languageLabel}</option>
            {languages.map((language) => (
              <option key={language} value={language}>
                {language.toUpperCase()}
              </option>
            ))}
          </select>
        </FilterGroup>

        <FilterGroup title={copy.modeLabel}>
          <div className="grid max-h-36 gap-1 overflow-auto text-sm text-foreground/80">
            {modes.map((mode) => (
              <label key={mode.id} className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  name="mode"
                  value={mode.id}
                  defaultChecked={state.selectedModes.includes(mode.id)}
                />
                {mode.label}
              </label>
            ))}
          </div>
        </FilterGroup>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <FilterGroup title={copy.versionLabel}>
          <div className="grid gap-1 text-sm text-foreground/80">
            {versions.map((version) => (
              <label key={version.id} className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  name="version"
                  value={version.id}
                  defaultChecked={state.selectedVersions.includes(version.id)}
                />
                {version.value}
              </label>
            ))}
          </div>
        </FilterGroup>

        <FilterGroup title={copy.categoryLabel}>
          <div className="grid gap-1 text-sm text-foreground/80">
            {categories.map((category) => (
              <label key={category.id} className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  name="category"
                  value={category.id}
                  defaultChecked={state.selectedCategories.includes(category.id)}
                />
                {category.label}
              </label>
            ))}
          </div>
        </FilterGroup>
      </div>
    </form>
  );
}
