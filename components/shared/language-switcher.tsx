"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { LOCALE_COOKIE_NAME, ONE_YEAR_IN_SECONDS, type Locale } from "@/lib/i18n/config";
import { replaceLocaleInPathname } from "@/lib/i18n/locale";

interface LanguageSwitcherProps {
  locale: Locale;
  label: string;
  localeNames: Record<Locale, string>;
}

export function LanguageSwitcher({
  locale,
  label,
  localeNames,
}: LanguageSwitcherProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const handleLocaleChange = (nextLocale: Locale): void => {
    if (nextLocale === locale) {
      return;
    }

    document.cookie = `${LOCALE_COOKIE_NAME}=${nextLocale}; path=/; max-age=${ONE_YEAR_IN_SECONDS}; samesite=lax`;

    const targetPath = replaceLocaleInPathname(pathname, nextLocale);
    const queryString = searchParams.toString();
    const href = queryString ? `${targetPath}?${queryString}` : targetPath;
    router.push(href);
    router.refresh();
  };

  return (
    <label className="inline-flex items-center gap-2 rounded-md border border-border/70 bg-surface-1/80 px-2 py-1 text-xs text-foreground/80">
      <span className="hidden sm:inline">{label}</span>
      <select
        className="bg-transparent text-sm text-foreground outline-none"
        value={locale}
        onChange={(event) => handleLocaleChange(event.target.value as Locale)}
        aria-label={label}
      >
        {Object.entries(localeNames).map(([key, value]) => (
          <option key={key} value={key}>
            {value}
          </option>
        ))}
      </select>
    </label>
  );
}
