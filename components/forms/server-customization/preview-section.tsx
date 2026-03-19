"use client";

import { AppBadge } from "@/components/ui/app-badge";
import { ServerCardPresentation } from "@/components/servers/server-card-presentation";
import { ServerHeroBanner } from "@/components/servers/server-hero-banner";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import { buildCustomizationPreview } from "@/lib/servers/customization";
import { getPresentationModeLabel } from "@/lib/servers/presentation-copy";
import type { DashboardServer } from "@/lib/types";
import type { DashboardServerCustomizationDraft } from "@/components/forms/server-customization/types";

interface PreviewSectionProps {
  server: DashboardServer;
  shortDescription: string;
  draft: DashboardServerCustomizationDraft;
  dictionary: Dictionary;
  copy: Dictionary["dashboard"];
}

export function PreviewSection({
  server,
  shortDescription,
  draft,
  dictionary,
  copy,
}: PreviewSectionProps) {
  const baseCustomization = {
    branding: {
      iconUrl: draft.iconUrl,
      promoLine: draft.promoLine,
      accentColor: draft.accentColor,
      badgeText: draft.badgeText,
    },
    media: {
      bannerUrl: draft.bannerUrl,
      cardCoverUrl: draft.cardCoverUrl,
      screenshots: draft.screenshotUrls
        .filter((url) => url.trim().length > 0)
        .map((url, index) => ({
          id: `preview-shot-${index + 1}`,
          url,
        })),
    },
    presentation: {
      mode: draft.presentationMode,
      highlightStyle: draft.highlightStyle,
      featuredLabel: draft.featuredLabel,
      isFeaturedStylePlaceholder: draft.isFeaturedStylePlaceholder,
    },
  };

  const customization = {
    ...baseCustomization,
    preview: buildCustomizationPreview(baseCustomization),
  };

  return (
    <section className="space-y-3">
      <div>
        <p className="text-sm font-semibold text-foreground">{copy.customizationPreviewTitle}</p>
        <p className="text-xs text-foreground/60">{copy.customizationPreviewSubtitle}</p>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-foreground/60">
            {copy.customizationPreviewCard}
          </p>
          <ServerCardPresentation
            server={{
              id: server.id,
              slug: server.slug,
              name: server.name,
              shortDescription,
              online: server.online,
              maxOnline: server.maxOnline,
              votes: server.votes,
              trendingScore: server.trendingScore,
              isModded: server.isModded,
              isPremium: server.isPremium,
              isCracked: server.isCracked,
              country: server.country,
              language: server.language,
              modes: server.modes,
              customization,
            }}
            dictionary={dictionary}
            footer={
              <div className="grid gap-2 sm:grid-cols-2">
                <div className="inline-flex h-10 items-center justify-center rounded-md border border-brand/30 bg-brand/15 px-3 text-sm font-medium text-brand/85">
                  {copy.customizationPreviewVoteButton}
                </div>
                <div className="inline-flex h-10 items-center justify-center rounded-md border border-border/70 bg-surface-2/70 px-3 text-sm font-medium text-foreground/75">
                  {copy.customizationPreviewOpenButton}
                </div>
              </div>
            }
          />
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-foreground/60">
            {copy.customizationPreviewHero}
          </p>
          <div className="rounded-xl border border-border/70 bg-surface-1/75 p-3">
            <ServerHeroBanner
              name={server.name}
              shortDescription={shortDescription}
              customization={customization}
              modeLabel={getPresentationModeLabel(customization.presentation.mode, dictionary)}
              statusSlot={<AppBadge tone="secondary">{copy.customizationPreviewStatus}</AppBadge>}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

