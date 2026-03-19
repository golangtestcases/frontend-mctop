"use client";

import { useMemo } from "react";
import { AppBadge } from "@/components/ui/app-badge";
import { BaseCard } from "@/components/ui/base-card";
import { CopyIpButton } from "@/components/servers/copy-ip-button";
import { ServerGallery } from "@/components/servers/server-gallery";
import { ServerHeroBanner } from "@/components/servers/server-hero-banner";
import { ServerReviews } from "@/components/servers/server-reviews";
import { VoteServerButton } from "@/components/servers/vote-server-button";
import { useIsClient } from "@/hooks/use-is-client";
import type { LocalizedServerUiCopy } from "@/lib/content/public-copy";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import { readLocalServerBannerOverride, withBannerOverride } from "@/lib/servers/local-overrides";
import { getPresentationModeLabel } from "@/lib/servers/presentation-copy";
import type { ServerDetails } from "@/lib/types";
import { formatCompactNumber, formatDateLabel, formatPlayerCount } from "@/lib/utils/format";

interface ServerDetailsPanelProps {
  locale: Locale;
  server: ServerDetails;
  dictionary: Dictionary;
  copy: LocalizedServerUiCopy["details"];
}

export function ServerDetailsPanel({
  locale,
  server,
  dictionary,
  copy,
}: ServerDetailsPanelProps) {
  const isClient = useIsClient();

  const serverWithLocalOverrides = useMemo(() => {
    if (!isClient) {
      return server;
    }

    const localBannerOverride = readLocalServerBannerOverride(server.id);

    if (
      localBannerOverride === null ||
      localBannerOverride === server.customization.media.bannerUrl
    ) {
      return server;
    }

    return {
      ...server,
      bannerUrl: localBannerOverride,
      customization: withBannerOverride(server.customization, localBannerOverride),
    };
  }, [isClient, server]);

  const ipWithPort = `${serverWithLocalOverrides.ip}:${serverWithLocalOverrides.port}`;
  const modeLabel = getPresentationModeLabel(
    serverWithLocalOverrides.customization.presentation.mode,
    dictionary,
  );

  return (
    <div className="space-y-6">
      <BaseCard className="overflow-hidden">
        <ServerHeroBanner
          name={serverWithLocalOverrides.name}
          shortDescription={serverWithLocalOverrides.shortDescription}
          customization={serverWithLocalOverrides.customization}
          modeLabel={modeLabel}
          className="-mx-5 -mt-5 mb-5 rounded-b-xl"
          statusSlot={
            <AppBadge tone={serverWithLocalOverrides.online > 0 ? "success" : "danger"}>
              {serverWithLocalOverrides.online > 0
                ? dictionary.servers.cardOnline
                : dictionary.servers.cardOffline}
            </AppBadge>
          }
        />

        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <AppBadge>{serverWithLocalOverrides.country}</AppBadge>
            <AppBadge>{serverWithLocalOverrides.language.toUpperCase()}</AppBadge>
            {serverWithLocalOverrides.isPremium ? (
              <AppBadge tone="warning">{dictionary.servers.cardPremium}</AppBadge>
            ) : null}
            {serverWithLocalOverrides.isCracked ? (
              <AppBadge tone="secondary">{dictionary.servers.cardCracked}</AppBadge>
            ) : null}
            {serverWithLocalOverrides.categories.map((category) => (
              <AppBadge key={category.id} tone="primary">
                {category.label}
              </AppBadge>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <VoteServerButton
              serverId={serverWithLocalOverrides.id}
              serverName={serverWithLocalOverrides.name}
              label={copy.voteNow}
              copy={dictionary.publicUi.details}
            />
            <CopyIpButton ipWithPort={ipWithPort} label={copy.copyIp} copiedLabel={copy.copiedIp} />
            {serverWithLocalOverrides.discordUrl ? (
              <a
                href={serverWithLocalOverrides.discordUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center rounded-md border border-border/70 bg-surface-2/70 px-4 text-sm text-foreground/80 hover:text-foreground"
              >
                {copy.joinDiscord}
              </a>
            ) : null}
            {serverWithLocalOverrides.websiteUrl ? (
              <a
                href={serverWithLocalOverrides.websiteUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center rounded-md border border-border/70 bg-surface-2/70 px-4 text-sm text-foreground/80 hover:text-foreground"
              >
                {copy.openWebsite}
              </a>
            ) : null}
            {serverWithLocalOverrides.mapUrl ? (
              <a
                href={serverWithLocalOverrides.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center rounded-md border border-border/70 bg-surface-2/70 px-4 text-sm text-foreground/80 hover:text-foreground"
              >
                {copy.openMap}
              </a>
            ) : null}
          </div>
        </div>
      </BaseCard>

      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-6">
          <BaseCard
            title={dictionary.servers.detailsEyebrow}
            subtitle={dictionary.servers.detailsDescription}
          >
            <p className="text-sm leading-relaxed text-foreground/80">
              {serverWithLocalOverrides.fullDescription}
            </p>
          </BaseCard>

          <ServerGallery screenshots={serverWithLocalOverrides.customization.media.screenshots} copy={copy} />
          <ServerReviews reviews={serverWithLocalOverrides.reviews} copy={copy} locale={locale} />
        </div>

        <div className="space-y-6">
          <BaseCard title={copy.sidebarTitle}>
            <div className="space-y-3 text-sm">
              <p className="flex items-center justify-between">
                <span className="text-foreground/65">{dictionary.servers.detailsAddress}</span>
                <span className="font-medium text-foreground">{ipWithPort}</span>
              </p>
              <p className="flex items-center justify-between">
                <span className="text-foreground/65">{dictionary.servers.detailsPlayers}</span>
                <span className="font-medium text-foreground">
                  {formatPlayerCount(serverWithLocalOverrides.online, serverWithLocalOverrides.maxOnline)}
                </span>
              </p>
              <p className="flex items-center justify-between">
                <span className="text-foreground/65">{dictionary.servers.statsVotes}</span>
                <span className="font-medium text-foreground">
                  {formatCompactNumber(serverWithLocalOverrides.votes)}
                </span>
              </p>
              <p className="flex items-center justify-between">
                <span className="text-foreground/65">{dictionary.servers.statsTrending}</span>
                <span className="font-medium text-foreground">{serverWithLocalOverrides.trendingScore}</span>
              </p>
              <p className="flex items-center justify-between">
                <span className="text-foreground/65">{dictionary.servers.statsUptime}</span>
                <span className="font-medium text-foreground">{serverWithLocalOverrides.uptimePercentage}%</span>
              </p>
              <p className="flex items-center justify-between">
                <span className="text-foreground/65">{dictionary.servers.statsReviews}</span>
                <span className="font-medium text-foreground">{serverWithLocalOverrides.reviews.length}</span>
              </p>
            </div>
          </BaseCard>

          <BaseCard title={copy.versions}>
            <div className="flex flex-wrap gap-2">
              {serverWithLocalOverrides.versions.map((version) => (
                <AppBadge key={version.id}>{version.value}</AppBadge>
              ))}
            </div>
          </BaseCard>

          <BaseCard title={copy.modes}>
            <div className="flex flex-wrap gap-2">
              {serverWithLocalOverrides.modes.map((mode) => (
                <AppBadge key={mode.id}>{mode.label}</AppBadge>
              ))}
            </div>
          </BaseCard>

          <BaseCard title={copy.updatedAt}>
            <p className="text-sm text-foreground/75">
              {formatDateLabel(serverWithLocalOverrides.updatedAt, locale)}
            </p>
          </BaseCard>
        </div>
      </div>
    </div>
  );
}
