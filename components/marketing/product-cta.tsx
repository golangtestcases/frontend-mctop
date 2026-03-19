import { CTAButton } from "@/components/ui/cta-button";
import { PublicSection } from "@/components/layout/public-section";
import { cn } from "@/lib/utils/cn";

interface ProductCtaProps {
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  className?: string;
}

export function ProductCta({
  title,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
  className,
}: ProductCtaProps) {
  return (
    <PublicSection className={cn("pt-0", className)}>
      <div className="relative overflow-hidden rounded-2xl border border-border/70 bg-gradient-to-br from-surface-1 via-surface-1 to-surface-2 p-8 sm:p-10">
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{ backgroundImage: "var(--gradient-glow)" }}
          aria-hidden
        />
        <div className="relative z-10">
          <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">{title}</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-foreground/75 sm:text-base">
            {description}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <CTAButton href={primaryHref} label={primaryLabel} size="lg" />
            <CTAButton
              href={secondaryHref}
              label={secondaryLabel}
              size="lg"
              variant="faded"
              color="default"
            />
          </div>
        </div>
      </div>
    </PublicSection>
  );
}
