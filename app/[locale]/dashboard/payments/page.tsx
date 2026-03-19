import type { Metadata } from "next";
import { CampaignsTable } from "@/components/dashboard/campaigns-table";
import { InvoicesTable } from "@/components/dashboard/invoices-table";
import { PaymentsSummaryCards } from "@/components/dashboard/payments-summary-cards";
import { PageHeader } from "@/components/layout/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { api } from "@/lib/api/client";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getLocaleFromParams } from "@/lib/i18n/server";
import { buildMetadata } from "@/lib/utils/metadata";

interface DashboardPaymentsPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: DashboardPaymentsPageProps): Promise<Metadata> {
  const locale = await getLocaleFromParams(params);
  const dictionary = await getDictionary(locale);

  return buildMetadata({
    title: dictionary.dashboard.paymentsTitle,
    description: dictionary.dashboard.paymentsDescription,
    path: "/dashboard/payments",
    locale,
    noIndex: true,
  });
}

export default async function DashboardPaymentsPage({
  params,
}: DashboardPaymentsPageProps) {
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

  const [overview, invoices, campaigns] = await Promise.all([
    api.dashboard.getPaymentsOverview(user.id),
    api.dashboard.getInvoices(user.id),
    api.dashboard.getPromotionCampaigns(user.id),
  ]);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={dictionary.dashboard.overviewEyebrow}
        title={dictionary.dashboard.paymentsTitle}
        description={dictionary.dashboard.paymentsDescription}
      />
      <PaymentsSummaryCards locale={locale} overview={overview} copy={dictionary.dashboard} />
      <InvoicesTable locale={locale} invoices={invoices} copy={dictionary.dashboard} />
      <CampaignsTable locale={locale} campaigns={campaigns} copy={dictionary.dashboard} />
    </div>
  );
}
