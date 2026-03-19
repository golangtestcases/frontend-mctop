import type { Metadata } from "next";
import { DashboardServerTable } from "@/components/dashboard/dashboard-server-table";
import { SummaryCards } from "@/components/dashboard/summary-cards";
import { PageHeader } from "@/components/layout/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { api } from "@/lib/api/client";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getLocaleFromParams } from "@/lib/i18n/server";
import { buildMetadata } from "@/lib/utils/metadata";

interface DashboardServersPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: DashboardServersPageProps): Promise<Metadata> {
  const locale = await getLocaleFromParams(params);
  const dictionary = await getDictionary(locale);

  return buildMetadata({
    title: dictionary.dashboard.serversTitle,
    description: dictionary.dashboard.serversDescription,
    path: "/dashboard/servers",
    locale,
    noIndex: true,
  });
}

export default async function DashboardServersPage({
  params,
}: DashboardServersPageProps) {
  const locale = await getLocaleFromParams(params);
  const dictionary = await getDictionary(locale);
  const user = await api.auth.getSessionUser();

  if (!user) {
    return (
      <EmptyState
        title={dictionary.dashboard.sessionRequiredTitle}
        description={dictionary.dashboard.sessionRequiredDescription}
      />
    );
  }

  const [summary, servers] = await Promise.all([
    api.dashboard.getSummary(user.id),
    api.dashboard.getOwnedServers(user.id),
  ]);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={dictionary.dashboard.overviewEyebrow}
        title={dictionary.dashboard.serversTitle}
        description={dictionary.dashboard.serversDescription}
      />
      <SummaryCards summary={summary} copy={dictionary.dashboard} />
      {servers.length ? (
        <DashboardServerTable locale={locale} copy={dictionary.dashboard} servers={servers} />
      ) : (
        <EmptyState
          title={dictionary.dashboard.noServersTitle}
          description={dictionary.dashboard.noServersDescription}
        />
      )}
    </div>
  );
}
