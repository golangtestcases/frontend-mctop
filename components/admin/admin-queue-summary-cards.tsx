import { BaseCard } from "@/components/ui/base-card";
import { formatCompactNumber } from "@/lib/utils/format";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import type { AdminQueueSummary } from "@/lib/types";

interface AdminQueueSummaryCardsProps {
  summary: AdminQueueSummary;
  copy: Dictionary["admin"];
}

export function AdminQueueSummaryCards({ summary, copy }: AdminQueueSummaryCardsProps) {
  const summaryConfig = [
    {
      key: "pendingReviews",
      label: copy.metricPendingReviews,
      value: formatCompactNumber(summary.pendingReviews),
    },
    {
      key: "escalatedReviews",
      label: copy.metricEscalated,
      value: formatCompactNumber(summary.escalatedReviews),
    },
    {
      key: "averageWaitHours",
      label: copy.metricAverageWaitHours,
      value: `${formatCompactNumber(summary.averageWaitHours)}h`,
    },
    {
      key: "flaggedReports",
      label: copy.metricFlaggedReports,
      value: formatCompactNumber(summary.flaggedReports),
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
