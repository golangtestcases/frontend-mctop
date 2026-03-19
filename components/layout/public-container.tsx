import type { PropsWithChildren } from "react";
import { cn } from "@/lib/utils/cn";

interface PublicContainerProps extends PropsWithChildren {
  className?: string;
}

export function PublicContainer({ children, className }: PublicContainerProps) {
  return (
    <div className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)}>
      {children}
    </div>
  );
}
