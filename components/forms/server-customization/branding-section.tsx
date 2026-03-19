"use client";

import { Input } from "@heroui/react";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import {
  ACCENT_COLOR_OPTIONS,
  getAccentColorToken,
} from "@/lib/servers/customization";
import type { AccentColorOption } from "@/lib/types";
import { cn } from "@/lib/utils/cn";
import type { DashboardServerCustomizationDraft } from "@/components/forms/server-customization/types";

interface BrandingSectionProps {
  value: DashboardServerCustomizationDraft;
  copy: Dictionary["dashboard"];
  onChange: (next: Partial<DashboardServerCustomizationDraft>) => void;
}

function getAccentLabel(option: AccentColorOption, copy: Dictionary["dashboard"]): string {
  if (option === "emerald") {
    return copy.customizationAccentEmerald;
  }

  if (option === "sky") {
    return copy.customizationAccentSky;
  }

  if (option === "amber") {
    return copy.customizationAccentAmber;
  }

  if (option === "rose") {
    return copy.customizationAccentRose;
  }

  if (option === "violet") {
    return copy.customizationAccentViolet;
  }

  return copy.customizationAccentSlate;
}

export function BrandingSection({ value, copy, onChange }: BrandingSectionProps) {
  return (
    <section className="space-y-3">
      <div>
        <p className="text-sm font-semibold text-foreground">{copy.customizationBrandingTitle}</p>
        <p className="text-xs text-foreground/60">{copy.customizationBrandingSubtitle}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Input
          label={copy.customizationIconUrl}
          labelPlacement="outside"
          value={value.iconUrl}
          onValueChange={(nextValue) => onChange({ iconUrl: nextValue })}
        />

        <div className="space-y-2">
          <p className="text-sm font-medium text-foreground">{copy.customizationAccentColor}</p>
          <div className="flex flex-wrap gap-2">
            {ACCENT_COLOR_OPTIONS.map((option) => {
              const token = getAccentColorToken(option);
              const selected = value.accentColor === option;

              return (
                <button
                  key={option}
                  type="button"
                  className={cn(
                    "inline-flex items-center gap-2 rounded-md border px-2.5 py-1.5 text-xs text-foreground/85 transition-colors",
                    selected
                      ? "border-brand/60 bg-brand/15"
                      : "border-border/70 bg-surface-2/60 hover:bg-surface-2",
                  )}
                  onClick={() => onChange({ accentColor: option })}
                >
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: token.hex }}
                    aria-hidden
                  />
                  {getAccentLabel(option, copy)}
                </button>
              );
            })}
          </div>
        </div>

        <Input
          label={copy.customizationPromoLine}
          labelPlacement="outside"
          value={value.promoLine}
          onValueChange={(nextValue) => onChange({ promoLine: nextValue })}
          maxLength={90}
        />

        <Input
          label={copy.customizationBadgeText}
          labelPlacement="outside"
          value={value.badgeText}
          onValueChange={(nextValue) => onChange({ badgeText: nextValue })}
          maxLength={32}
        />
      </div>
    </section>
  );
}

