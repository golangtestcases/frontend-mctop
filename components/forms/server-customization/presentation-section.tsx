"use client";

import { Input, Switch } from "@heroui/react";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import type { CardPresentationMode, ServerHighlightStyle } from "@/lib/types";
import { cn } from "@/lib/utils/cn";
import type { DashboardServerCustomizationDraft } from "@/components/forms/server-customization/types";

interface PresentationSectionProps {
  value: DashboardServerCustomizationDraft;
  copy: Dictionary["dashboard"];
  onChange: (next: Partial<DashboardServerCustomizationDraft>) => void;
}

interface SelectorOption<TValue extends string> {
  value: TValue;
  label: string;
  hint: string;
}

function presentationModeOptions(copy: Dictionary["dashboard"]): SelectorOption<CardPresentationMode>[] {
  return [
    {
      value: "standard",
      label: copy.customizationModeStandard,
      hint: copy.customizationModeStandardHint,
    },
    {
      value: "enhanced",
      label: copy.customizationModeEnhanced,
      hint: copy.customizationModeEnhancedHint,
    },
    {
      value: "premium",
      label: copy.customizationModePremium,
      hint: copy.customizationModePremiumHint,
    },
  ];
}

function highlightStyleOptions(
  copy: Dictionary["dashboard"],
): SelectorOption<ServerHighlightStyle>[] {
  return [
    {
      value: "none",
      label: copy.customizationHighlightNone,
      hint: copy.customizationHighlightNoneHint,
    },
    {
      value: "soft",
      label: copy.customizationHighlightSoft,
      hint: copy.customizationHighlightSoftHint,
    },
    {
      value: "strong",
      label: copy.customizationHighlightStrong,
      hint: copy.customizationHighlightStrongHint,
    },
  ];
}

function SelectorRow<TValue extends string>({
  selectedValue,
  options,
  onSelect,
}: {
  selectedValue: TValue;
  options: SelectorOption<TValue>[];
  onSelect: (value: TValue) => void;
}) {
  return (
    <div className="grid gap-2 md:grid-cols-3">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className={cn(
            "rounded-lg border px-3 py-2 text-left transition-colors",
            selectedValue === option.value
              ? "border-brand/55 bg-brand/15"
              : "border-border/70 bg-surface-2/60 hover:bg-surface-2",
          )}
          onClick={() => onSelect(option.value)}
        >
          <p className="text-sm font-medium text-foreground">{option.label}</p>
          <p className="text-xs text-foreground/60">{option.hint}</p>
        </button>
      ))}
    </div>
  );
}

export function PresentationSection({
  value,
  copy,
  onChange,
}: PresentationSectionProps) {
  return (
    <section className="space-y-3">
      <div>
        <p className="text-sm font-semibold text-foreground">{copy.customizationPresentationTitle}</p>
        <p className="text-xs text-foreground/60">{copy.customizationPresentationSubtitle}</p>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <p className="text-sm font-medium text-foreground">{copy.customizationModeLabel}</p>
          <SelectorRow
            selectedValue={value.presentationMode}
            options={presentationModeOptions(copy)}
            onSelect={(presentationMode) => onChange({ presentationMode })}
          />
        </div>

        <div className="space-y-2">
          <p className="text-sm font-medium text-foreground">{copy.customizationHighlightStyle}</p>
          <SelectorRow
            selectedValue={value.highlightStyle}
            options={highlightStyleOptions(copy)}
            onSelect={(highlightStyle) => onChange({ highlightStyle })}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Switch
            isSelected={value.isFeaturedStylePlaceholder}
            onValueChange={(isFeaturedStylePlaceholder) => onChange({ isFeaturedStylePlaceholder })}
          >
            {copy.customizationFeaturedToggle}
          </Switch>
          <Input
            label={copy.customizationFeaturedLabel}
            labelPlacement="outside"
            value={value.featuredLabel}
            isDisabled={!value.isFeaturedStylePlaceholder}
            onValueChange={(featuredLabel) => onChange({ featuredLabel })}
          />
        </div>

        <p className="text-xs text-foreground/55">{copy.customizationVisibilityHint}</p>
      </div>
    </section>
  );
}

