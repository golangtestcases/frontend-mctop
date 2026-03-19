import { PageHeader } from "@/components/layout/page-header";
import { PublicSection } from "@/components/layout/public-section";
import { BaseCard } from "@/components/ui/base-card";
import type { MarketingStep } from "@/lib/content/product";

interface ProductWorkflowProps {
  eyebrow: string;
  title: string;
  description: string;
  items: MarketingStep[];
}

export function ProductWorkflow({
  eyebrow,
  title,
  description,
  items,
}: ProductWorkflowProps) {
  return (
    <PublicSection className="pt-0">
      <PageHeader eyebrow={eyebrow} title={title} description={description} />
      <div className="grid gap-4 lg:grid-cols-3">
        {items.map((item) => (
          <BaseCard key={item.id} title={item.title}>
            <p className="text-sm leading-relaxed text-foreground/75">{item.description}</p>
          </BaseCard>
        ))}
      </div>
    </PublicSection>
  );
}
