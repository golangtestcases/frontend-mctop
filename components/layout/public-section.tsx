import type { PropsWithChildren } from "react";
import { PublicContainer } from "@/components/layout/public-container";
import { cn } from "@/lib/utils/cn";

interface PublicSectionProps extends PropsWithChildren {
  className?: string;
}

export function PublicSection({ children, className }: PublicSectionProps) {
  return (
    <section className={cn("py-12 sm:py-16", className)}>
      <PublicContainer>{children}</PublicContainer>
    </section>
  );
}
