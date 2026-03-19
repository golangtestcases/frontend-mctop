import type { Metadata } from "next";
import { DashboardQuickActions } from "@/components/dashboard/dashboard-quick-actions";
import { OwnedServersSnapshot } from "@/components/dashboard/owned-servers-snapshot";
import { RecentVotesPanel } from "@/components/dashboard/recent-votes-panel";
import { SummaryCards } from "@/components/dashboard/summary-cards";
import { PageHeader } from "@/components/layout/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { api } from "@/lib/api/client";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getLocaleFromParams } from "@/lib/i18n/server";
import { buildMetadata } from "@/lib/utils/metadata";

interface DashboardPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: DashboardPageProps): Promise<Metadata> {
  const locale = await getLocaleFromParams(params);
  const dictionary = await getDictionary(locale);

  return buildMetadata({
    title: dictionary.dashboard.overviewTitle,
    description: dictionary.dashboard.overviewDescription,
    path: "/dashboard",
    locale,
    noIndex: true,
  });
}

export default async function DashboardPage({ params }: DashboardPageProps) {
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
        title={dictionary.dashboard.overviewTitle}
        description={dictionary.dashboard.overviewDescription}
      />
      <SummaryCards summary={summary} copy={dictionary.dashboard} />
      <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <OwnedServersSnapshot locale={locale} copy={dictionary.dashboard} servers={servers} />
        <div className="space-y-6">
          <DashboardQuickActions
            locale={locale}
            copy={dictionary.dashboard}
            firstServerId={servers[0]?.id}
          />
          <RecentVotesPanel
            locale={locale}
            copy={dictionary.dashboard}
            serverIds={servers.map((server) => server.id)}
          />
        </div>
      </div>
    </div>
  );
}
