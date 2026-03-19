import { BaseCard } from "@/components/ui/base-card";
import { formatCompactNumber, formatCurrency } from "@/lib/utils/format";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import type { DashboardPaymentsOverview } from "@/lib/types";

interface PaymentsSummaryCardsProps {
  locale: Locale;
  overview: DashboardPaymentsOverview;
  copy: Dictionary["dashboard"];
}

export function PaymentsSummaryCards({
  locale,
  overview,
  copy,
}: PaymentsSummaryCardsProps) {
  const summaryConfig = [
    {
      key: "monthSpendUsd",
      label: copy.paymentsMetricMonthSpend,
      value: formatCurrency(overview.monthSpendUsd, locale),
    },
    {
      key: "pendingInvoicesUsd",
      label: copy.paymentsMetricPendingBalance,
      value: formatCurrency(overview.pendingInvoicesUsd, locale),
    },
    {
      key: "paidInvoicesCount",
      label: copy.paymentsMetricPaidInvoices,
      value: formatCompactNumber(overview.paidInvoicesCount),
    },
    {
      key: "activeCampaignsCount",
      label: copy.paymentsMetricActiveCampaigns,
      value: formatCompactNumber(overview.activeCampaignsCount),
    },
  ] as const;

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {summaryConfig.map((metric) => (
        <BaseCard key={metric.key} className="min-h-28">
          <p className="text-xs uppercase tracking-[0.16em] text-foreground/55">{metric.label}</p>
          <p className="mt-2 text-3xl font-semibold text-foreground">{metric.value}</p>
        </BaseCard>
      ))}
    </div>
  );
}
