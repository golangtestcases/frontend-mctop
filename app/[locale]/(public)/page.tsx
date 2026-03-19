import type { Metadata } from "next";
import { HeroBanner } from "@/components/marketing/hero-banner";
import { ProductCta } from "@/components/marketing/product-cta";
import { ProductFeatureGrid } from "@/components/marketing/product-feature-grid";
import { ProductWorkflow } from "@/components/marketing/product-workflow";
import { ServerGridSection } from "@/components/servers/server-grid-section";
import { api } from "@/lib/api/client";
import { getPublicCopy } from "@/lib/content/public-copy";
import { ROUTES } from "@/lib/constants/routes";
import { getProductCopy } from "@/lib/content/product";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { localizePath } from "@/lib/i18n/locale";
import { getLocaleFromParams } from "@/lib/i18n/server";
import { buildMetadata } from "@/lib/utils/metadata";

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const locale = await getLocaleFromParams(params);
  const dictionary = await getDictionary(locale);

  return buildMetadata({
    title: dictionary.home.brand,
    description: dictionary.home.heroSubtitle,
    path: "/",
    locale,
  });
}

export default async function HomePage({ params }: HomePageProps) {
  const locale = await getLocaleFromParams(params);
  const dictionary = await getDictionary(locale);
  const publicCopy = getPublicCopy(locale);
  const productCopy = getProductCopy(locale);

  const [topServers, latestServers] = await Promise.all([
    api.servers.getServerCards({ sortBy: "votes" }),
    api.servers.getServerCards({ sortBy: "newest" }),
  ]);

  return (
    <>
      <HeroBanner locale={locale} dictionary={dictionary} copy={publicCopy.home} />

      <ServerGridSection
        locale={locale}
        dictionary={dictionary}
        eyebrow={publicCopy.home.topEyebrow}
        title={publicCopy.home.topTitle}
        description={publicCopy.home.topDescription}
        servers={topServers.slice(0, 6)}
        className="pt-0"
      />

      <ServerGridSection
        locale={locale}
        dictionary={dictionary}
        eyebrow={publicCopy.home.latestEyebrow}
        title={publicCopy.home.latestTitle}
        description={publicCopy.home.latestDescription}
        servers={latestServers.slice(0, 3)}
        className="pt-0"
      />

      <ProductFeatureGrid
        eyebrow={productCopy.home.pillars.eyebrow}
        title={productCopy.home.pillars.title}
        description={productCopy.home.pillars.description}
        items={productCopy.home.pillars.items}
      />

      <ProductWorkflow
        eyebrow={productCopy.home.workflow.eyebrow}
        title={productCopy.home.workflow.title}
        description={productCopy.home.workflow.description}
        items={productCopy.home.workflow.items}
      />
      <ProductCta
        title={productCopy.home.cta.title}
        description={productCopy.home.cta.description}
        primaryLabel={productCopy.home.cta.primaryLabel}
        primaryHref={localizePath(ROUTES.servers, locale)}
        secondaryLabel={productCopy.home.cta.secondaryLabel}
        secondaryHref={localizePath(ROUTES.register, locale)}
      />
    </>
  );
}
