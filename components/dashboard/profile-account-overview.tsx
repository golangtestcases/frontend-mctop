import { AppBadge } from "@/components/ui/app-badge";
import { BaseCard } from "@/components/ui/base-card";
import { formatDateLabel } from "@/lib/utils/format";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import type { User } from "@/lib/types";

interface ProfileAccountOverviewProps {
  locale: Locale;
  user: User | null;
  copy: Dictionary["dashboard"];
}

const roleKeyByRole: Record<User["role"], keyof Dictionary["dashboard"]> = {
  guest: "profileRoleGuest",
  user: "profileRoleUser",
  owner: "profileRoleOwner",
  admin: "profileRoleAdmin",
};

export function ProfileAccountOverview({ locale, user, copy }: ProfileAccountOverviewProps) {
  return (
    <BaseCard title={copy.profileAccountSummaryTitle} subtitle={copy.profileAccountSummarySubtitle}>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-border/65 bg-surface-2/70 p-3">
          <p className="text-xs text-foreground/55">{copy.formDisplayName}</p>
          <p className="mt-1 font-medium text-foreground">{user?.displayName ?? "-"}</p>
        </div>
        <div className="rounded-lg border border-border/65 bg-surface-2/70 p-3">
          <p className="text-xs text-foreground/55">{copy.formEmail}</p>
          <p className="mt-1 font-medium text-foreground">{user?.email ?? "-"}</p>
        </div>
        <div className="rounded-lg border border-border/65 bg-surface-2/70 p-3">
          <p className="text-xs text-foreground/55">{copy.profileMemberSince}</p>
          <p className="mt-1 font-medium text-foreground">
            {user ? formatDateLabel(user.joinedAt, locale) : "-"}
          </p>
        </div>
        <div className="rounded-lg border border-border/65 bg-surface-2/70 p-3">
          <p className="text-xs text-foreground/55">{copy.profileRole}</p>
          <p className="mt-1 font-medium text-foreground">
            {user ? copy[roleKeyByRole[user.role]] : copy.profileRoleGuest}
          </p>
        </div>
        <div className="rounded-lg border border-border/65 bg-surface-2/70 p-3 sm:col-span-2">
          <p className="text-xs text-foreground/55">{copy.profileVerificationStatus}</p>
          <div className="mt-1">
            <AppBadge tone={user?.verified ? "success" : "warning"}>
              {user?.verified ? copy.verified : copy.profileVerificationPending}
            </AppBadge>
          </div>
        </div>
      </div>
    </BaseCard>
  );
}
