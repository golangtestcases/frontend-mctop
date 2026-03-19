import type { PropsWithChildren } from "react";
import { MainNavigation } from "@/components/layout/main-navigation";
import { PublicContainer } from "@/components/layout/public-container";
import { LanguageSwitcher } from "@/components/shared/language-switcher";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { getAdminNavItems } from "@/lib/constants/navigation";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getLocaleFromParams } from "@/lib/i18n/server";

interface AdminLayoutProps extends PropsWithChildren {
  params: Promise<{ locale: string }>;
}

export default async function AdminLayout({ children, params }: AdminLayoutProps) {
  const locale = await getLocaleFromParams(params);
  const dictionary = await getDictionary(locale);
  const navItems = getAdminNavItems(locale, dictionary);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-6 rounded-xl border border-border/70 bg-surface-1/80 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-foreground/55">
              {dictionary.admin.area}
            </p>
            <p className="mt-1 text-sm text-foreground/75">{dictionary.admin.layoutDescription}</p>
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
          </div>
        </div>
        <div className="mt-4">
          <MainNavigation items={navItems} />
        </div>
      </header>
      <PublicContainer className="px-0">{children}</PublicContainer>
    </div>
  );
}
