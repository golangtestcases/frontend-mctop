import type { CSSProperties, ReactNode } from "react";
import { AppBadge } from "@/components/ui/app-badge";
import {
  getAccentColorToken,
  isEnhancedPresentation,
} from "@/lib/servers/customization";
import type { ServerCustomization } from "@/lib/types";
import { cn } from "@/lib/utils/cn";

interface ServerHeroBannerProps {
  name: string;
  shortDescription: string;
  customization: ServerCustomization;
  modeLabel: string;
  className?: string;
  statusSlot?: ReactNode;
}

export function ServerHeroBanner({
  name,
  shortDescription,
  customization,
  modeLabel,
  className,
  statusSlot,
}: ServerHeroBannerProps) {
  const accentToken = getAccentColorToken(customization.branding.accentColor);
  const isEnhanced = isEnhancedPresentation(customization.presentation.mode);
  const highlightStyle = customization.presentation.highlightStyle;
  const hasPromoLine = customization.preview.showPromoLine;
  const hasBadge = customization.preview.showBadge;
  const hasBanner = customization.preview.showHeroBanner;
  const highlightColor =
    highlightStyle === "strong"
      ? accentToken.strong
      : highlightStyle === "soft"
        ? accentToken.soft
        : "rgba(0, 0, 0, 0)";

  const heroStyle: CSSProperties = {
    borderColor: isEnhanced ? highlightColor : undefined,
    backgroundImage: hasBanner
      ? `linear-gradient(135deg, ${highlightColor}, rgba(0, 0, 0, 0.45)), url(${customization.media.bannerUrl})`
      : `linear-gradient(135deg, ${highlightColor}, color-mix(in srgb, var(--color-surface-3) 65%, transparent))`,
    backgroundSize: hasBanner ? "cover" : undefined,
    backgroundPosition: hasBanner ? "center" : undefined,
  };

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-border/70 px-5 py-5",
        className,
      )}
      style={heroStyle}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-surface-1/72 via-surface-1/52 to-transparent" />
      <div className="relative flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-2">
          <p className="text-lg font-semibold text-foreground">{name}</p>
          <p className="text-sm text-foreground/80">{shortDescription}</p>
          {hasPromoLine ? (
            <p className="text-xs font-medium" style={{ color: accentToken.hex }}>
              {customization.branding.promoLine}
            </p>
          ) : null}
          <div className="flex flex-wrap gap-2">
            <AppBadge>{modeLabel}</AppBadge>
            {hasBadge ? <AppBadge tone="warning">{customization.branding.badgeText}</AppBadge> : null}
            {customization.presentation.isFeaturedStylePlaceholder &&
            customization.presentation.featuredLabel ? (
              <AppBadge tone="primary">{customization.presentation.featuredLabel}</AppBadge>
            ) : null}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">{statusSlot}</div>
      </div>
    </div>
  );
}
