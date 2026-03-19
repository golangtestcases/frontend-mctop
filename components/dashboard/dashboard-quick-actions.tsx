import Link from "next/link";
import { BaseCard } from "@/components/ui/base-card";
import { ROUTES } from "@/lib/constants/routes";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import { localizePath } from "@/lib/i18n/locale";

interface DashboardQuickActionsProps {
  locale: Locale;
  copy: Dictionary["dashboard"];
  firstServerId?: string;
}

function ActionLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="rounded-md border border-border/70 bg-surface-2/70 px-3 py-2 text-sm font-medium text-foreground hover:bg-surface-2"
    >
      {label}
    </Link>
  );
}

export function DashboardQuickActions({
  locale,
  copy,
  firstServerId,
}: DashboardQuickActionsProps) {
  const serversHref = localizePath(ROUTES.dashboardServers, locale);
  const profileHref = localizePath(ROUTES.dashboardProfile, locale);
  const firstServerHref = firstServerId ? `${serversHref}/${firstServerId}` : null;
  const firstServerEditHref = firstServerId ? `${serversHref}/${firstServerId}/edit` : null;

  return (
    <BaseCard title={copy.quickActionsTitle} subtitle={copy.quickActionsSubtitle}>
      <div className="flex flex-wrap gap-2">
        <ActionLink href={serversHref} label={copy.quickActionManageServers} />
        <ActionLink href={profileHref} label={copy.quickActionProfile} />
        {firstServerHref ? (
          <ActionLink href={firstServerHref} label={copy.quickActionServerDetails} />
        ) : null}
        {firstServerEditHref ? (
          <ActionLink href={firstServerEditHref} label={copy.quickActionServerEdit} />
        ) : null}
      </div>
    </BaseCard>
  );
}
