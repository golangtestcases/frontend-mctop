import { PageHeader } from "@/components/layout/page-header";
import { PublicSection } from "@/components/layout/public-section";
import { BaseCard } from "@/components/ui/base-card";
import type { MarketingPillar } from "@/lib/content/product";

interface ProductFeatureGridProps {
  eyebrow: string;
  title: string;
  description: string;
  items: MarketingPillar[];
}

export function ProductFeatureGrid({
  eyebrow,
  title,
  description,
  items,
}: ProductFeatureGridProps) {
  return (
    <PublicSection className="pt-0">
      <PageHeader eyebrow={eyebrow} title={title} description={description} />
      <div className="grid gap-4 xl:grid-cols-3">
        {items.map((item) => (
          <BaseCard key={item.id} title={item.title} subtitle={item.description}>
            <ul className="space-y-2 text-sm text-foreground/75">
              {item.points.map((point) => (
                <li key={point} className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-brand" aria-hidden />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </BaseCard>
        ))}
      </div>
    </PublicSection>
  );
}
