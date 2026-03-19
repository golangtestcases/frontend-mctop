"use client";

import type { ComponentProps, ReactNode } from "react";
import { Chip } from "@heroui/react";

type BadgeTone =
  | "default"
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "danger";

interface AppBadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  variant?: ComponentProps<typeof Chip>["variant"];
}

export function AppBadge({
  children,
  tone = "default",
  variant = "flat",
}: AppBadgeProps) {
  return (
    <Chip
      color={tone}
      size="sm"
      radius="sm"
      variant={variant}
      className="border border-border/70"
    >
      {children}
    </Chip>
  );
}
