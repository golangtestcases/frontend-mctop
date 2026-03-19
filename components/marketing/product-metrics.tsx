import { PageHeader } from "@/components/layout/page-header";
import { PublicSection } from "@/components/layout/public-section";
import { BaseCard } from "@/components/ui/base-card";
import { formatCompactNumber } from "@/lib/utils/format";

interface MetricItem {
  id: string;
  label: string;
  value: number;
  hint: string;
}

interface ProductMetricsProps {
  eyebrow: string;
  title: string;
  description: string;
  items: MetricItem[];
}

export function ProductMetrics({
  eyebrow,
  title,
  description,
  items,
}: ProductMetricsProps) {
  return (
    <PublicSection className="pt-4">
      <PageHeader eyebrow={eyebrow} title={title} description={description} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {items.map((item) => (
          <BaseCard key={item.id} className="min-h-32">
            <p className="text-xs uppercase tracking-[0.16em] text-foreground/55">
              {item.label}
            </p>
            <p className="mt-2 text-3xl font-semibold text-foreground">
              {formatCompactNumber(item.value)}
            </p>
            <p className="mt-2 text-xs text-foreground/60">{item.hint}</p>
          </BaseCard>
        ))}
      </div>
    </PublicSection>
  );
}
