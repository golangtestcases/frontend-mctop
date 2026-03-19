"use client";

import Link from "next/link";
import { useActivePath } from "@/hooks/use-active-path";
import { cn } from "@/lib/utils/cn";
import type { NavItem } from "@/lib/types";

interface MainNavigationProps {
  items: NavItem[];
  orientation?: "horizontal" | "vertical";
  ariaLabel?: string;
}

export function MainNavigation({
  items,
  orientation = "horizontal",
  ariaLabel = "Primary Navigation",
}: MainNavigationProps) {
  const { isActive } = useActivePath();

  return (
    <nav aria-label={ariaLabel}>
      <ul
        className={cn(
          "flex gap-1",
          orientation === "horizontal" ? "items-center" : "flex-col",
        )}
      >
        {items.map((item) => {
          const active = isActive(item.href, item.match ?? "prefix");

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "inline-flex rounded-md px-3 py-2 text-sm transition-colors",
                  active
                    ? "bg-surface-3 text-foreground"
                    : "text-foreground/70 hover:bg-surface-2 hover:text-foreground",
                )}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
