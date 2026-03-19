import type { Metadata } from "next";
import { ProfileAccountOverview } from "@/components/dashboard/profile-account-overview";
import { ProfileSettingsForm } from "@/components/forms/profile-settings-form";
import { BaseCard } from "@/components/ui/base-card";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/layout/page-header";
import { api } from "@/lib/api/client";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getLocaleFromParams } from "@/lib/i18n/server";
import { buildMetadata } from "@/lib/utils/metadata";

interface DashboardProfilePageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: DashboardProfilePageProps): Promise<Metadata> {
  const locale = await getLocaleFromParams(params);
  const dictionary = await getDictionary(locale);

  return buildMetadata({
    title: dictionary.dashboard.profileTitle,
    description: dictionary.dashboard.profileDescription,
    path: "/dashboard/profile",
    locale,
    noIndex: true,
  });
}

export default async function DashboardProfilePage({
  params,
}: DashboardProfilePageProps) {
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

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={dictionary.dashboard.overviewEyebrow}
        title={dictionary.dashboard.profileTitle}
        description={dictionary.dashboard.profileDescription}
      />

      <ProfileAccountOverview locale={locale} user={user} copy={dictionary.dashboard} />

      <BaseCard
        title={dictionary.dashboard.profileSettingsTitle}
        subtitle={dictionary.dashboard.profileSettingsSubtitle}
      >
        <ProfileSettingsForm user={user} copy={dictionary.dashboard} />
      </BaseCard>
    </div>
  );
}
