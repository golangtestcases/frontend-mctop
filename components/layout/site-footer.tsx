import Link from "next/link";
import { PublicContainer } from "@/components/layout/public-container";
import { ROUTES } from "@/lib/constants/routes";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import { localizePath } from "@/lib/i18n/locale";

interface SiteFooterProps {
  locale: Locale;
  dictionary: Dictionary;
}

export function SiteFooter({ locale, dictionary }: SiteFooterProps) {
  return (
    <footer className="mt-16 border-t border-border/60 py-10">
      <PublicContainer className="flex flex-col gap-6 text-sm text-foreground/65 sm:flex-row sm:items-center sm:justify-between">
        <p>{dictionary.footer.tagline}</p>
        <div className="flex flex-wrap items-center gap-4">
          <Link className="hover:text-foreground" href={localizePath(ROUTES.features, locale)}>
            {dictionary.navigation.features}
          </Link>
          <Link className="hover:text-foreground" href={localizePath(ROUTES.forOwners, locale)}>
            {dictionary.navigation.forOwners}
          </Link>
          <Link className="hover:text-foreground" href={localizePath(ROUTES.servers, locale)}>
            {dictionary.footer.browseServers}
          </Link>
          <Link className="hover:text-foreground" href={localizePath(ROUTES.login, locale)}>
            {dictionary.navigation.login}
          </Link>
          <Link className="hover:text-foreground" href={localizePath(ROUTES.admin, locale)}>
            {dictionary.footer.admin}
          </Link>
        </div>
      </PublicContainer>
    </footer>
  );
}
