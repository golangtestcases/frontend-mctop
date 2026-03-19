"use client";

import { useMemo, useState } from "react";
import { AppBadge } from "@/components/ui/app-badge";
import { SearchInput } from "@/components/ui/search-input";
import { cn } from "@/lib/utils/cn";

interface ServerFiltersProps {
  modeLabels: string[];
  searchLabel: string;
  searchPlaceholder: string;
  hint: string;
  className?: string;
}

export function ServerFilters({
  modeLabels,
  searchLabel,
  searchPlaceholder,
  hint,
  className,
}: ServerFiltersProps) {
  const [query, setQuery] = useState("");

  const previewedModes = useMemo(() => modeLabels.slice(0, 6), [modeLabels]);

  return (
    <div
      className={cn(
        "space-y-4 rounded-xl border border-border/75 bg-surface-1/70 p-4",
        className,
      )}
    >
      <SearchInput
        label={searchLabel}
        placeholder={searchPlaceholder}
        value={query}
        onValueChange={setQuery}
      />
      <div className="flex flex-wrap gap-2">
        {previewedModes.map((mode) => (
          <AppBadge key={mode}>{mode}</AppBadge>
        ))}
      </div>
      <p className="text-xs text-foreground/50">{hint}</p>
    </div>
  );
}
