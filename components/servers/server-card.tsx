"use client";

import Link from "next/link";
import { useMemo } from "react";
import { ServerCardPresentation } from "@/components/servers/server-card-presentation";
import { VoteServerButton } from "@/components/servers/vote-server-button";
import { useIsClient } from "@/hooks/use-is-client";
import { ROUTES } from "@/lib/constants/routes";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import { localizePath } from "@/lib/i18n/locale";
import { readLocalServerBannerOverride, withBannerOverride } from "@/lib/servers/local-overrides";
import type { ServerCard as ServerCardType } from "@/lib/types";

interface ServerCardProps {
  server: ServerCardType;
  locale: Locale;
  dictionary: Dictionary;
  className?: string;
  rank?: number;
}

export function ServerCard({
  server,
  locale,
  dictionary,
  className,
  rank,
}: ServerCardProps) {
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
      customization: withBannerOverride(server.customization, localBannerOverride),
    };
  }, [isClient, server]);

  return (
    <ServerCardPresentation
      server={serverWithLocalOverrides}
      dictionary={dictionary}
      className={className}
      rank={rank}
      footer={
        <div className="grid gap-2 sm:grid-cols-2">
          <VoteServerButton
            serverId={serverWithLocalOverrides.id}
            serverName={serverWithLocalOverrides.name}
            label={dictionary.publicUi.details.voteNow}
            copy={dictionary.publicUi.details}
            className="w-full"
          />
          <Link
            href={`${localizePath(ROUTES.servers, locale)}/${serverWithLocalOverrides.slug}`}
            className="inline-flex w-full items-center justify-center rounded-md border border-brand/30 bg-brand/15 px-3 py-2 text-sm font-medium text-brand transition-colors hover:bg-brand/25"
          >
            {dictionary.servers.openServer}
          </Link>
        </div>
      }
    />
  );
}
