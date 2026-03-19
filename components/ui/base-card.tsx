"use client";

import type { CSSProperties, ReactNode } from "react";
import { Card, CardBody, CardHeader } from "@heroui/react";
import { cn } from "@/lib/utils/cn";

interface BaseCardProps {
  title?: string;
  subtitle?: string;
  headerSlot?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  style?: CSSProperties;
}

export function BaseCard({
  title,
  subtitle,
  headerSlot,
  children,
  className,
  bodyClassName,
  style,
}: BaseCardProps) {
  const hasHeader = title || subtitle || headerSlot;

  return (
    <Card
      className={cn("border border-border/80 bg-surface-1/85 shadow-card", className)}
      style={style}
    >
      {hasHeader ? (
        <CardHeader className="flex items-start justify-between gap-3 p-5 pb-3">
          <div className="space-y-1">
            {title ? (
              <h3 className="text-base font-semibold text-foreground">{title}</h3>
            ) : null}
            {subtitle ? (
              <p className="text-sm text-foreground/65">{subtitle}</p>
            ) : null}
          </div>
          {headerSlot}
        </CardHeader>
      ) : null}
      <CardBody className={cn("p-5", bodyClassName)}>{children}</CardBody>
    </Card>
  );
}
