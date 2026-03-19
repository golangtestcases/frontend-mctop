"use client";

import { Skeleton } from "@heroui/react";
import { cn } from "@/lib/utils/cn";

interface LoadingSkeletonProps {
  lines?: number;
  className?: string;
}

export function LoadingSkeleton({ lines = 3, className }: LoadingSkeletonProps) {
  return (
    <div className={cn("space-y-3", className)} aria-hidden>
      {Array.from({ length: lines }).map((_, index) => (
        <Skeleton
          key={index}
          className={cn(
            "rounded-lg",
            index === 0 ? "h-5 w-3/4" : index === lines - 1 ? "h-4 w-1/2" : "h-4 w-full",
          )}
        />
      ))}
    </div>
  );
}
