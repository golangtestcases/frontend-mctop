import type { Metadata } from "next";
import { AdminQueueSummaryCards } from "@/components/admin/admin-queue-summary-cards";
import { AdminReviewQueueTable } from "@/components/admin/admin-review-queue-table";
import { PageHeader } from "@/components/layout/page-header";
import { api } from "@/lib/api/client";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getLocaleFromParams } from "@/lib/i18n/server";
import { buildMetadata } from "@/lib/utils/metadata";

interface AdminServersPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: AdminServersPageProps): Promise<Metadata> {
  const locale = await getLocaleFromParams(params);
  const dictionary = await getDictionary(locale);

  return buildMetadata({
    title: dictionary.admin.serversTitle,
    description: dictionary.admin.serversDescription,
    path: "/admin/servers",
    locale,
    noIndex: true,
  });
}

export default async function AdminServersPage({ params }: AdminServersPageProps) {
  const locale = await getLocaleFromParams(params);
  const dictionary = await getDictionary(locale);
  const [summary, queue] = await Promise.all([
    api.admin.getQueueSummary(),
    api.admin.getServerReviewQueue(),
  ]);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={dictionary.admin.eyebrow}
        title={dictionary.admin.serversTitle}
        description={dictionary.admin.serversDescription}
      />
      <AdminQueueSummaryCards summary={summary} copy={dictionary.admin} />
      <AdminReviewQueueTable locale={locale} copy={dictionary.admin} reviews={queue} />
    </div>
  );
}
