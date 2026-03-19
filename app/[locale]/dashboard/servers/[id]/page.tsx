import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppBadge } from "@/components/ui/app-badge";
import { BaseCard } from "@/components/ui/base-card";
import { PageHeader } from "@/components/layout/page-header";
import { ROUTES } from "@/lib/constants/routes";
import { api } from "@/lib/api/client";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { localizePath } from "@/lib/i18n/locale";
import { validateLocale } from "@/lib/i18n/server";
import { buildMetadata } from "@/lib/utils/metadata";
import { formatDateLabel, formatPlayerCount } from "@/lib/utils/format";

interface DashboardServerDetailsPageProps {
  params: Promise<{ locale: string; id: string }>;
}

const statusTone = {
  online: "success",
  degraded: "warning",
  offline: "danger",
} as const;

export async function generateMetadata({
  params,
}: DashboardServerDetailsPageProps): Promise<Metadata> {
  const { id, locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  const dictionary = await getDictionary(locale);

  return buildMetadata({
    title: `${dictionary.navigation.servers} ${id}`,
    path: `/dashboard/servers/${id}`,
    locale,
    noIndex: true,
  });
}

export default async function DashboardServerDetailsPage({
  params,
}: DashboardServerDetailsPageProps) {
  const { id, locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  const dictionary = await getDictionary(locale);
  const user = await api.auth.getSessionUser();

  if (!user) {
    notFound();
  }

  const server = await api.dashboard.getOwnedServerById(user.id, id);

  if (!server) {
    notFound();
  }

  const publicListingHref = `${localizePath(ROUTES.servers, locale)}/${server.slug}`;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={dictionary.dashboard.overviewEyebrow}
        title={server.name}
        description={dictionary.dashboard.detailDescription}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={publicListingHref}
              className="rounded-md border border-border/80 bg-surface-2/70 px-3 py-2 text-sm font-medium text-foreground hover:bg-surface-2"
            >
              {dictionary.dashboard.openPublicListing}
            </Link>
            <Link
              href={`${localizePath(ROUTES.dashboardServers, locale)}/${server.id}/edit`}
              className="rounded-md border border-brand/30 bg-brand/15 px-3 py-2 text-sm font-medium text-brand hover:bg-brand/25"
            >
              {dictionary.dashboard.editServer}
            </Link>
          </div>
        }
      />

      <BaseCard title={dictionary.dashboard.operationalSnapshot}>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-lg border border-border/65 bg-surface-2/70 p-3">
            <p className="text-xs text-foreground/55">{dictionary.dashboard.status}</p>
            <p className="mt-1">
              <AppBadge tone={statusTone[server.status]}>{server.status}</AppBadge>
            </p>
          </div>
          <div className="rounded-lg border border-border/65 bg-surface-2/70 p-3">
            <p className="text-xs text-foreground/55">{dictionary.dashboard.players}</p>
            <p className="mt-1 font-medium text-foreground">
              {formatPlayerCount(server.online, server.maxOnline)}
            </p>
          </div>
          <div className="rounded-lg border border-border/65 bg-surface-2/70 p-3">
            <p className="text-xs text-foreground/55">{dictionary.dashboard.votesToday}</p>
            <p className="mt-1 font-medium text-foreground">{server.votesToday}</p>
          </div>
          <div className="rounded-lg border border-border/65 bg-surface-2/70 p-3">
            <p className="text-xs text-foreground/55">{dictionary.dashboard.pendingReports}</p>
            <p className="mt-1 font-medium text-foreground">{server.pendingReports}</p>
          </div>
        </div>
      </BaseCard>

      <div className="grid gap-6 xl:grid-cols-2">
        <BaseCard title={dictionary.dashboard.performanceSnapshot}>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-border/65 bg-surface-2/70 p-3">
              <p className="text-xs text-foreground/55">{dictionary.dashboard.votesThisMonth}</p>
              <p className="mt-1 font-medium text-foreground">{server.votesThisMonth}</p>
            </div>
            <div className="rounded-lg border border-border/65 bg-surface-2/70 p-3">
              <p className="text-xs text-foreground/55">{dictionary.dashboard.averageRating}</p>
              <p className="mt-1 font-medium text-foreground">{server.averageRating.toFixed(1)}</p>
            </div>
            <div className="rounded-lg border border-border/65 bg-surface-2/70 p-3">
              <p className="text-xs text-foreground/55">{dictionary.dashboard.nextVoteReset}</p>
              <p className="mt-1 font-medium text-foreground">
                {formatDateLabel(server.nextVoteResetAt, locale)}
              </p>
            </div>
            <div className="rounded-lg border border-border/65 bg-surface-2/70 p-3">
              <p className="text-xs text-foreground/55">{dictionary.dashboard.lastSync}</p>
              <p className="mt-1 font-medium text-foreground">
                {formatDateLabel(server.lastSyncAt, locale)}
              </p>
            </div>
          </div>
        </BaseCard>

        <BaseCard title={dictionary.dashboard.serverIdentityTitle}>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-border/65 bg-surface-2/70 p-3">
              <p className="text-xs text-foreground/55">{dictionary.dashboard.serverIdentifier}</p>
              <p className="mt-1 font-medium text-foreground">{server.id}</p>
            </div>
            <div className="rounded-lg border border-border/65 bg-surface-2/70 p-3">
              <p className="text-xs text-foreground/55">{dictionary.dashboard.serverSlug}</p>
              <p className="mt-1 font-medium text-foreground">{server.slug}</p>
            </div>
            <div className="rounded-lg border border-border/65 bg-surface-2/70 p-3 sm:col-span-2">
              <p className="text-xs text-foreground/55">{dictionary.dashboard.publicListing}</p>
              <Link
                href={publicListingHref}
                className="mt-1 inline-block font-medium text-brand hover:text-brand/80"
              >
                {dictionary.dashboard.openPublicListing}
              </Link>
            </div>
          </div>
        </BaseCard>
      </div>
    </div>
  );
}
