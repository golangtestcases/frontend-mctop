import { BaseCard } from "@/components/ui/base-card";
import { formatCompactNumber } from "@/lib/utils/format";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import type { DashboardSummary } from "@/lib/types";

interface SummaryCardsProps {
  summary: DashboardSummary;
  copy: Dictionary["dashboard"];
}

export function SummaryCards({ summary, copy }: SummaryCardsProps) {
  const summaryConfig = [
    { key: "totalServers", label: copy.metricManagedServers },
    { key: "totalVotesToday", label: copy.metricVotesToday },
    { key: "totalVotesThisMonth", label: copy.metricVotesMonth },
    { key: "unresolvedReports", label: copy.metricPendingReports },
  ] as const;

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {summaryConfig.map((metric) => (
        <BaseCard key={metric.key} className="min-h-28">
          <p className="text-xs uppercase tracking-[0.16em] text-foreground/55">{metric.label}</p>
          <p className="mt-2 text-3xl font-semibold text-foreground">
            {formatCompactNumber(summary[metric.key])}
          </p>
        </BaseCard>
      ))}
    </div>
  );
}
