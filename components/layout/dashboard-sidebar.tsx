"use client";

import { Card, CardBody } from "@heroui/react";
import { MainNavigation } from "@/components/layout/main-navigation";
import { getDashboardNavItems } from "@/lib/constants/navigation";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import type { User } from "@/lib/types";

interface DashboardSidebarProps {
  user: User;
  locale: Locale;
  dictionary: Dictionary;
}

export function DashboardSidebar({ user, locale, dictionary }: DashboardSidebarProps) {
  const navItems = getDashboardNavItems(locale, dictionary);

  return (
    <aside className="w-full space-y-4 lg:max-w-64">
      <Card className="border border-border/80 bg-surface-1/90">
        <CardBody className="space-y-2 p-4">
          <p className="text-xs uppercase tracking-[0.18em] text-foreground/55">
            {dictionary.dashboard.sidebarOperator}
          </p>
          <p className="text-base font-semibold text-foreground">{user.displayName}</p>
          <p className="text-xs text-foreground/60">@{user.username}</p>
        </CardBody>
      </Card>

      <Card className="border border-border/80 bg-surface-1/90">
        <CardBody className="p-3">
          <MainNavigation items={navItems} orientation="vertical" />
        </CardBody>
      </Card>
    </aside>
  );
}
