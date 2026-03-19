import Link from "next/link";
import { AppBadge } from "@/components/ui/app-badge";
import { BaseCard } from "@/components/ui/base-card";
import { ROUTES } from "@/lib/constants/routes";
import { cn } from "@/lib/utils/cn";
import { formatPlayerCount } from "@/lib/utils/format";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import { localizePath } from "@/lib/i18n/locale";
import type { DashboardServer } from "@/lib/types";

interface DashboardServerTableProps {
  locale: Locale;
  copy: Dictionary["dashboard"];
  servers: DashboardServer[];
}

const statusClassName: Record<DashboardServer["status"], string> = {
  online: "text-green-500 dark:text-green-300",
  degraded: "text-amber-600 dark:text-amber-300",
  offline: "text-rose-600 dark:text-rose-300",
};

const statusTone: Record<DashboardServer["status"], "success" | "warning" | "danger"> = {
  online: "success",
  degraded: "warning",
  offline: "danger",
};

export function DashboardServerTable({ locale, copy, servers }: DashboardServerTableProps) {
  return (
    <BaseCard title={copy.tableTitle} subtitle={copy.tableSubtitle}>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[860px] text-left text-sm">
          <thead>
            <tr className="text-foreground/55">
              <th className="pb-3 font-medium">{copy.tableServer}</th>
              <th className="pb-3 font-medium">{copy.tableStatus}</th>
              <th className="pb-3 font-medium">{copy.tablePlayers}</th>
              <th className="pb-3 font-medium">{copy.tableVotesToday}</th>
              <th className="pb-3 font-medium">{copy.tableVotesMonth}</th>
              <th className="pb-3 font-medium">{copy.tableReports}</th>
              <th className="pb-3 font-medium">{copy.tableRating}</th>
              <th className="pb-3 font-medium">{copy.tableActions}</th>
            </tr>
          </thead>
          <tbody>
            {servers.map((server) => (
              <tr key={server.id} className="border-t border-border/50">
                <td className="py-3">
                  <p className="font-medium text-foreground">{server.name}</p>
                  <p className="text-xs text-foreground/55">{server.slug}</p>
                </td>
                <td className={cn("py-3 font-medium capitalize", statusClassName[server.status])}>
                  <AppBadge tone={statusTone[server.status]}>{server.status}</AppBadge>
                </td>
                <td className="py-3 text-foreground/80">
                  {formatPlayerCount(server.online, server.maxOnline)}
                </td>
                <td className="py-3 text-foreground/80">{server.votesToday}</td>
                <td className="py-3 text-foreground/80">{server.votesThisMonth}</td>
                <td className="py-3 text-foreground/80">{server.pendingReports}</td>
                <td className="py-3 text-foreground/80">{server.averageRating.toFixed(1)}</td>
                <td className="py-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      href={`${localizePath(ROUTES.dashboardServers, locale)}/${server.id}`}
                      className="text-brand transition-colors hover:text-brand/80"
                    >
                      {copy.tableOpen}
                    </Link>
                    <Link
                      href={`${localizePath(ROUTES.dashboardServers, locale)}/${server.id}/edit`}
                      className="text-foreground/75 transition-colors hover:text-foreground"
                    >
                      {copy.tableEdit}
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </BaseCard>
  );
}
