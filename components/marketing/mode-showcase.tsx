import { PageHeader } from "@/components/layout/page-header";
import { PublicSection } from "@/components/layout/public-section";
import { BaseCard } from "@/components/ui/base-card";
import type { Mode } from "@/lib/types";

interface ModeShowcaseProps {
  eyebrow: string;
  title: string;
  description: string;
  listingLabel: string;
  modes: Array<Mode & { listings: number }>;
}

export function ModeShowcase({
  eyebrow,
  title,
  description,
  listingLabel,
  modes,
}: ModeShowcaseProps) {
  return (
    <PublicSection className="pt-0">
      <PageHeader eyebrow={eyebrow} title={title} description={description} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {modes.map((mode) => (
          <BaseCard key={mode.id} title={mode.label} subtitle={mode.description}>
            <p className="text-xs uppercase tracking-[0.16em] text-foreground/55">
              {mode.listings} {listingLabel}
            </p>
          </BaseCard>
        ))}
      </div>
    </PublicSection>
  );
}
