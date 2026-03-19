import Link from "next/link";
import { AppBadge } from "@/components/ui/app-badge";
import { BaseCard } from "@/components/ui/base-card";
import { ROUTES } from "@/lib/constants/routes";
import { formatPlayerCount } from "@/lib/utils/format";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import { localizePath } from "@/lib/i18n/locale";
import type { DashboardServer } from "@/lib/types";

interface OwnedServersSnapshotProps {
  locale: Locale;
  servers: DashboardServer[];
  copy: Dictionary["dashboard"];
}

const statusTone: Record<DashboardServer["status"], "success" | "warning" | "danger"> = {
  online: "success",
  degraded: "warning",
  offline: "danger",
};

export function OwnedServersSnapshot({ locale, servers, copy }: OwnedServersSnapshotProps) {
  const snapshotServers = servers.slice(0, 3);
  const serversPageHref = localizePath(ROUTES.dashboardServers, locale);

  return (
    <BaseCard
      title={copy.snapshotTitle}
      subtitle={copy.snapshotSubtitle}
      headerSlot={
        <Link href={serversPageHref} className="text-sm font-medium text-brand hover:text-brand/80">
          {copy.snapshotViewAll}
        </Link>
      }
    >
      {snapshotServers.length ? (
        <div className="grid gap-3">
          {snapshotServers.map((server) => (
            <div
              key={server.id}
              className="rounded-lg border border-border/65 bg-surface-2/70 p-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-medium text-foreground">{server.name}</p>
                  <p className="text-xs text-foreground/55">{server.slug}</p>
                </div>
                <AppBadge tone={statusTone[server.status]}>{server.status}</AppBadge>
              </div>
              <div className="mt-3 grid gap-2 text-xs text-foreground/70 sm:grid-cols-3">
                <p>{formatPlayerCount(server.online, server.maxOnline)}</p>
                <p>{`${copy.tableVotesToday}: ${server.votesToday}`}</p>
                <p>{`${copy.tableVotesMonth}: ${server.votesThisMonth}`}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-foreground/65">{copy.noServersDescription}</p>
      )}
    </BaseCard>
  );
}
