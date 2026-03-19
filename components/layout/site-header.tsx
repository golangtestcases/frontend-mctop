import Link from "next/link";
import { CTAButton } from "@/components/ui/cta-button";
import { MainNavigation } from "@/components/layout/main-navigation";
import { PublicContainer } from "@/components/layout/public-container";
import { LanguageSwitcher } from "@/components/shared/language-switcher";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { getPublicNavItems } from "@/lib/constants/navigation";
import { ROUTES } from "@/lib/constants/routes";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import { localizePath } from "@/lib/i18n/locale";

interface SiteHeaderProps {
  locale: Locale;
  dictionary: Dictionary;
}

export function SiteHeader({ locale, dictionary }: SiteHeaderProps) {
  const navItems = getPublicNavItems(locale, dictionary);

  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <PublicContainer className="flex min-h-16 items-center justify-between gap-4">
        <Link href={localizePath(ROUTES.home, locale)} className="group inline-flex items-center gap-3">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-brand/20 text-sm font-semibold text-brand">
            MC
          </span>
          <span className="text-sm font-semibold tracking-[0.16em] text-foreground/90 group-hover:text-foreground">
            {dictionary.home.brand}
          </span>
        </Link>

        <div className="hidden md:block">
          <MainNavigation items={navItems} />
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
          <div className="hidden items-center gap-2 sm:flex">
            <CTAButton
              href={localizePath(ROUTES.login, locale)}
              label={dictionary.navigation.login}
              variant="faded"
              color="default"
              size="sm"
            />
            <CTAButton
              href={localizePath(ROUTES.register, locale)}
              label={dictionary.navigation.register}
              size="sm"
            />
          </div>
        </div>
      </PublicContainer>
    </header>
  );
}
