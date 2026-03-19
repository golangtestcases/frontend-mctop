import Link from "next/link";
import { AppBadge } from "@/components/ui/app-badge";
import type { LocalizedServerUiCopy } from "@/lib/content/public-copy";

export interface ActiveFilterChip {
  key: string;
  label: string;
  href: string;
}

interface CatalogActiveFiltersProps {
  chips: ActiveFilterChip[];
  clearHref: string;
  copy: LocalizedServerUiCopy["catalog"];
}

export function CatalogActiveFilters({
  chips,
  clearHref,
  copy,
}: CatalogActiveFiltersProps) {
  if (!chips.length) {
    return null;
  }

  return (
    <div className="rounded-xl border border-border/75 bg-surface-1/70 p-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground/60">
          {copy.activeFilters}
        </span>
        {chips.map((chip) => (
          <Link key={chip.key} href={chip.href} className="inline-flex">
            <AppBadge>{chip.label} - {copy.removeFilter}</AppBadge>
          </Link>
        ))}
        <Link
          href={clearHref}
          className="text-xs font-medium text-brand hover:text-brand/80"
        >
          {copy.clearAll}
        </Link>
      </div>
    </div>
  );
}
