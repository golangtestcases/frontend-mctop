import type { ReactNode } from "react";
import { BaseCard } from "@/components/ui/base-card";
import { cn } from "@/lib/utils/cn";

interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <BaseCard className={cn("text-center", className)}>
      <div className="mx-auto flex max-w-xl flex-col items-center gap-3 py-6">
        <p className="text-lg font-semibold text-foreground">{title}</p>
        <p className="text-sm text-foreground/65">{description}</p>
        {action ? <div className="pt-2">{action}</div> : null}
      </div>
    </BaseCard>
  );
}
