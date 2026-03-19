"use client";

import { usePathname } from "next/navigation";

type MatchMode = "exact" | "prefix";

export function useActivePath() {
  const pathname = usePathname();

  const isActive = (href: string, mode: MatchMode = "prefix"): boolean => {
    if (mode === "exact") {
      return pathname === href;
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return {
    pathname,
    isActive,
  };
}
