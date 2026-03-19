import { PublicSection } from "@/components/layout/public-section";
import { CTAButton } from "@/components/ui/cta-button";
import type { LocalizedServerUiCopy } from "@/lib/content/public-copy";
import { ROUTES } from "@/lib/constants/routes";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import { localizePath } from "@/lib/i18n/locale";

interface HeroBannerProps {
  locale: Locale;
  dictionary: Dictionary;
  copy: LocalizedServerUiCopy["home"];
}

export function HeroBanner({ locale, dictionary, copy }: HeroBannerProps) {
  const catalogPath = localizePath(ROUTES.servers, locale);

  return (
    <PublicSection className="relative overflow-hidden pb-10 pt-14 sm:pb-14 sm:pt-18">
      <div className="rounded-2xl border border-border/75 bg-surface-1/75 p-8 shadow-card backdrop-blur-sm sm:p-12">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand">
          {dictionary.home.brand}
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
          {dictionary.home.heroTitle}
        </h1>
        <p className="mt-4 max-w-2xl text-base text-foreground/70">{dictionary.home.heroSubtitle}</p>

        <form action={catalogPath} method="get" className="mt-6">
          <label className="sr-only" htmlFor="hero-search">
            {dictionary.servers.searchLabel}
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              id="hero-search"
              name="q"
              type="search"
              placeholder={copy.heroSearchPlaceholder}
              className="h-11 w-full rounded-md border border-border/70 bg-surface-2/70 px-4 text-sm text-foreground outline-none focus:border-brand/60"
            />
            <button
              type="submit"
              className="inline-flex h-11 items-center justify-center rounded-md border border-brand/40 bg-brand/20 px-5 text-sm font-medium text-brand transition-colors hover:bg-brand/30"
            >
              {copy.heroSearchButton}
            </button>
          </div>
          <p className="mt-2 text-xs text-foreground/55">{copy.heroSearchHint}</p>
        </form>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <CTAButton
            href={catalogPath}
            label={dictionary.home.browseServers}
            size="lg"
          />
        </div>
      </div>
    </PublicSection>
  );
}
