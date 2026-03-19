import type { CSSProperties, ReactNode } from "react";
import { AppBadge } from "@/components/ui/app-badge";
import { BaseCard } from "@/components/ui/base-card";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import {
  getAccentColorToken,
  isEnhancedPresentation,
  isPremiumPresentation,
} from "@/lib/servers/customization";
import { getPresentationModeLabel } from "@/lib/servers/presentation-copy";
import type { Mode, ServerCustomization } from "@/lib/types";
import { cn } from "@/lib/utils/cn";
import { formatCompactNumber, formatPlayerCount } from "@/lib/utils/format";

export interface ServerCardPresentationData {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  online: number;
  maxOnline: number;
  votes: number;
  trendingScore: number;
  isModded: boolean;
  isPremium: boolean;
  isCracked: boolean;
  country: string;
  language: string;
  modes: Mode[];
  customization: ServerCustomization;
}

interface ServerCardPresentationProps {
  server: ServerCardPresentationData;
  dictionary: Dictionary;
  className?: string;
  rank?: number;
  footer?: ReactNode;
  statusSlot?: ReactNode;
}

export function ServerCardPresentation({
  server,
  dictionary,
  className,
  rank,
  footer,
  statusSlot,
}: ServerCardPresentationProps) {
  const accentToken = getAccentColorToken(server.customization.branding.accentColor);
  const mode = server.customization.presentation.mode;
  const highlightStyle = server.customization.presentation.highlightStyle;
  const isEnhanced = isEnhancedPresentation(mode);
  const isPremium = isPremiumPresentation(mode);
  const hasPromoLine = server.customization.preview.showPromoLine;
  const hasBadge = server.customization.preview.showBadge;
  const hasCover = server.customization.preview.showCardCover;
  const highlightColor =
    highlightStyle === "strong"
      ? accentToken.strong
      : highlightStyle === "soft"
        ? accentToken.soft
        : "rgba(0, 0, 0, 0)";

  const cardStyle: CSSProperties | undefined = isEnhanced
    ? {
        borderColor: highlightColor,
        backgroundImage: `linear-gradient(155deg, ${highlightColor}, transparent 60%)`,
      }
    : undefined;

  const cardCoverStyle: CSSProperties | undefined = hasCover
    ? {
        backgroundImage: `linear-gradient(145deg, ${accentToken.strong}, rgba(0, 0, 0, 0.08)), url(${server.customization.media.cardCoverUrl})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }
    : undefined;

  const iconStyle: CSSProperties = {
    borderColor: isEnhanced ? accentToken.soft : undefined,
    backgroundImage: `linear-gradient(145deg, ${accentToken.soft}, rgba(0, 0, 0, 0.12)), url(${server.customization.branding.iconUrl})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  };

  return (
    <BaseCard
      className={cn(
        "transition-transform duration-200 hover:-translate-y-1",
        isPremium && highlightStyle === "strong" && "shadow-[0_20px_34px_-24px_rgba(30,180,135,0.6)]",
        isPremium && highlightStyle === "soft" && "shadow-[0_18px_34px_-24px_rgba(30,180,135,0.45)]",
        className,
      )}
      bodyClassName="space-y-4"
      style={cardStyle}
    >
      {hasCover ? (
        <div
          className="relative -mx-5 -mt-5 mb-4 overflow-hidden border-b border-border/70 px-5 py-4"
          style={cardCoverStyle}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-surface-1/60 via-surface-1/35 to-transparent" />
          <div className="relative flex items-center justify-between gap-2">
            <AppBadge tone="warning">{dictionary.servers.cardModePremium}</AppBadge>
            {server.customization.presentation.isFeaturedStylePlaceholder &&
            server.customization.presentation.featuredLabel ? (
              <AppBadge tone="primary">{server.customization.presentation.featuredLabel}</AppBadge>
            ) : null}
          </div>
        </div>
      ) : null}

      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div
            className="inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-md border text-xs font-semibold uppercase text-foreground/90"
            style={iconStyle}
          >
            {rank ? `#${rank}` : server.name.slice(0, 2)}
          </div>
          <div className="space-y-1">
            <p className="text-base font-semibold text-foreground">{server.name}</p>
            <p className="text-sm text-foreground/70">{server.shortDescription}</p>
            {hasPromoLine ? (
              <p className="text-xs font-medium" style={{ color: accentToken.hex }}>
                {server.customization.branding.promoLine}
              </p>
            ) : null}
          </div>
        </div>
        {statusSlot ?? (
          <AppBadge tone={server.online > 0 ? "success" : "danger"}>
            {server.online > 0 ? dictionary.servers.cardOnline : dictionary.servers.cardOffline}
          </AppBadge>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        <AppBadge>{server.country}</AppBadge>
        <AppBadge>{server.language.toUpperCase()}</AppBadge>
        <AppBadge tone={mode === "premium" ? "warning" : mode === "enhanced" ? "primary" : "default"}>
          {getPresentationModeLabel(mode, dictionary)}
        </AppBadge>
        {server.isPremium ? <AppBadge tone="warning">{dictionary.servers.cardPremium}</AppBadge> : null}
        {server.isCracked ? <AppBadge tone="secondary">{dictionary.servers.cardCracked}</AppBadge> : null}
        <AppBadge tone={server.isModded ? "primary" : "default"}>
          {server.isModded ? dictionary.servers.cardModded : dictionary.servers.cardVanilla}
        </AppBadge>
        {hasBadge ? <AppBadge tone="warning">{server.customization.branding.badgeText}</AppBadge> : null}
        {server.customization.presentation.isFeaturedStylePlaceholder &&
        server.customization.presentation.featuredLabel ? (
          <AppBadge tone="primary">{server.customization.presentation.featuredLabel}</AppBadge>
        ) : null}
        {server.modes.slice(0, 2).map((modeItem) => (
          <AppBadge key={modeItem.id}>{modeItem.label}</AppBadge>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2 text-sm">
        <div className="rounded-lg border border-border/60 bg-surface-2/60 px-3 py-2">
          <p className="text-xs text-foreground/55">{dictionary.servers.cardPlayers}</p>
          <p className="font-medium text-foreground">
            {formatPlayerCount(server.online, server.maxOnline)}
          </p>
        </div>
        <div className="rounded-lg border border-border/60 bg-surface-2/60 px-3 py-2">
          <p className="text-xs text-foreground/55">{dictionary.servers.cardVotes}</p>
          <p className="font-medium text-foreground">{formatCompactNumber(server.votes)}</p>
        </div>
        <div className="rounded-lg border border-border/60 bg-surface-2/60 px-3 py-2">
          <p className="text-xs text-foreground/55">{dictionary.servers.cardTrending}</p>
          <p className="font-medium text-foreground">{server.trendingScore}</p>
        </div>
      </div>

      {footer}
    </BaseCard>
  );
}
