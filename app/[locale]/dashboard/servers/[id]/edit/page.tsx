import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DashboardServerEditForm } from "@/components/forms/dashboard-server-edit-form";
import { AppBadge } from "@/components/ui/app-badge";
import { BaseCard } from "@/components/ui/base-card";
import { PageHeader } from "@/components/layout/page-header";
import { api } from "@/lib/api/client";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { validateLocale } from "@/lib/i18n/server";
import { buildMetadata } from "@/lib/utils/metadata";

interface DashboardServerEditPageProps {
  params: Promise<{ locale: string; id: string }>;
}

const statusTone = {
  online: "success",
  degraded: "warning",
  offline: "danger",
} as const;

export async function generateMetadata({
  params,
}: DashboardServerEditPageProps): Promise<Metadata> {
  const { id, locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  const dictionary = await getDictionary(locale);

  return buildMetadata({
    title: `${dictionary.dashboard.editTitlePrefix} ${id}`,
    path: `/dashboard/servers/${id}/edit`,
    locale,
    noIndex: true,
  });
}

export default async function DashboardServerEditPage({
  params,
}: DashboardServerEditPageProps) {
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

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={dictionary.dashboard.overviewEyebrow}
        title={`${dictionary.dashboard.editTitlePrefix} ${server.name}`}
        description={dictionary.dashboard.editDescription}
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
            <p className="mt-1 font-medium text-foreground">{server.online}</p>
          </div>
          <div className="rounded-lg border border-border/65 bg-surface-2/70 p-3">
            <p className="text-xs text-foreground/55">{dictionary.dashboard.votesToday}</p>
            <p className="mt-1 font-medium text-foreground">{server.votesToday}</p>
          </div>
          <div className="rounded-lg border border-border/65 bg-surface-2/70 p-3">
            <p className="text-xs text-foreground/55">{dictionary.dashboard.votesThisMonth}</p>
            <p className="mt-1 font-medium text-foreground">{server.votesThisMonth}</p>
          </div>
        </div>
      </BaseCard>

      <BaseCard
        title={dictionary.dashboard.editFormTitle}
        subtitle={dictionary.dashboard.editFormSubtitle}
      >
        <DashboardServerEditForm
          server={server}
          copy={dictionary.dashboard}
          dictionary={dictionary}
        />
      </BaseCard>
    </div>
  );
}
