"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";

interface CTAButtonProps {
  label: ReactNode;
  href: string;
  variant?: "solid" | "flat" | "faded" | "bordered" | "light" | "shadow" | "ghost";
  color?: "default" | "primary" | "secondary" | "success" | "warning" | "danger";
  size?: "sm" | "md" | "lg";
}

export function CTAButton({
  label,
  href,
  variant = "solid",
  color = "primary",
  size = "md",
}: CTAButtonProps) {
  return (
    <Button as={Link} href={href} variant={variant} color={color} size={size} radius="sm">
      {label}
    </Button>
  );
}
