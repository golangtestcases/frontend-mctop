import type { Metadata } from "next";
import { AdminQueueSummaryCards } from "@/components/admin/admin-queue-summary-cards";
import { AdminReviewQueueTable } from "@/components/admin/admin-review-queue-table";
import { PageHeader } from "@/components/layout/page-header";
import { api } from "@/lib/api/client";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getLocaleFromParams } from "@/lib/i18n/server";
import { buildMetadata } from "@/lib/utils/metadata";

interface AdminPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: AdminPageProps): Promise<Metadata> {
  const locale = await getLocaleFromParams(params);
  const dictionary = await getDictionary(locale);

  return buildMetadata({
    title: dictionary.navigation.admin,
    description: dictionary.admin.description,
    path: "/admin",
    locale,
    noIndex: true,
  });
}

export default async function AdminPage({ params }: AdminPageProps) {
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
        title={dictionary.admin.title}
        description={dictionary.admin.description}
      />
      <AdminQueueSummaryCards summary={summary} copy={dictionary.admin} />
      <AdminReviewQueueTable locale={locale} copy={dictionary.admin} reviews={queue.slice(0, 4)} />
    </div>
  );
}
