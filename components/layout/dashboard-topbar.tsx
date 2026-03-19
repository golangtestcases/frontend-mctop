import { AppBadge } from "@/components/ui/app-badge";
import { LanguageSwitcher } from "@/components/shared/language-switcher";
import { MockLogoutButton } from "@/components/shared/mock-logout-button";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import type { User } from "@/lib/types";

interface DashboardTopbarProps {
  user: User;
  locale: Locale;
  dictionary: Dictionary;
}

export function DashboardTopbar({ user, locale, dictionary }: DashboardTopbarProps) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border/70 bg-surface-1/70 px-4 py-3">
      <div>
        <p className="text-xs uppercase tracking-[0.16em] text-foreground/55">
          {dictionary.dashboard.topbarTitle}
        </p>
        <p className="text-sm text-foreground/80">{dictionary.dashboard.topbarDescription}</p>
      </div>
      <div className="flex items-center gap-2">
        <LanguageSwitcher
          locale={locale}
          label={dictionary.languageSwitcher.label}
          localeNames={dictionary.localeNames}
        />
        <ThemeToggle
          label={dictionary.theme.label}
          darkLabel={dictionary.theme.dark}
          lightLabel={dictionary.theme.light}
        />
        <AppBadge tone={user.verified ? "success" : "warning"}>
          {user.verified
            ? dictionary.dashboard.verified
            : dictionary.dashboard.profileVerificationPending}
        </AppBadge>
        <span className="hidden text-sm text-foreground/75 sm:inline">{user.email}</span>
        <MockLogoutButton locale={locale} label={dictionary.dashboard.logout} />
      </div>
    </div>
  );
}
