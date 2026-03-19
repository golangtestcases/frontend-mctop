import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { PublicSection } from "@/components/layout/public-section";
import { ProductCta } from "@/components/marketing/product-cta";
import { ProductFeatureGrid } from "@/components/marketing/product-feature-grid";
import { ProductWorkflow } from "@/components/marketing/product-workflow";
import { ServerCard } from "@/components/servers/server-card";
import { api } from "@/lib/api/client";
import { ROUTES } from "@/lib/constants/routes";
import { getProductCopy } from "@/lib/content/product";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { localizePath } from "@/lib/i18n/locale";
import { getLocaleFromParams } from "@/lib/i18n/server";
import { buildMetadata } from "@/lib/utils/metadata";

interface FeaturesPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: FeaturesPageProps): Promise<Metadata> {
  const locale = await getLocaleFromParams(params);
  const dictionary = await getDictionary(locale);
  const productCopy = getProductCopy(locale);

  return buildMetadata({
    title: dictionary.navigation.features,
    description: productCopy.featuresPage.description,
    path: ROUTES.features,
    locale,
  });
}

export default async function FeaturesPage({ params }: FeaturesPageProps) {
  const locale = await getLocaleFromParams(params);
  const dictionary = await getDictionary(locale);
  const productCopy = getProductCopy(locale);
  const showcaseServers = (await api.servers.getServerCards({ sortBy: "votes" })).slice(0, 3);

  return (
    <>
      <PublicSection>
        <PageHeader
          eyebrow={productCopy.featuresPage.eyebrow}
          title={productCopy.featuresPage.title}
          description={productCopy.featuresPage.description}
        />
      </PublicSection>

      <ProductFeatureGrid
        eyebrow={productCopy.home.pillars.eyebrow}
        title={productCopy.home.pillars.title}
        description={productCopy.home.pillars.description}
        items={productCopy.home.pillars.items}
      />

      <PublicSection className="pt-0">
        <PageHeader
          eyebrow={productCopy.featuresPage.showcase.eyebrow}
          title={productCopy.featuresPage.showcase.title}
          description={productCopy.featuresPage.showcase.description}
        />
        <div className="grid gap-4 lg:grid-cols-3">
          {showcaseServers.map((server) => (
            <ServerCard key={server.id} server={server} locale={locale} dictionary={dictionary} />
          ))}
        </div>
      </PublicSection>

      <ProductWorkflow
        eyebrow={productCopy.home.workflow.eyebrow}
        title={productCopy.home.workflow.title}
        description={productCopy.home.workflow.description}
        items={productCopy.home.workflow.items}
      />

      <ProductCta
        title={productCopy.featuresPage.cta.title}
        description={productCopy.featuresPage.cta.description}
        primaryLabel={productCopy.featuresPage.cta.primaryLabel}
        primaryHref={localizePath(ROUTES.servers, locale)}
        secondaryLabel={dictionary.navigation.login}
        secondaryHref={localizePath(ROUTES.login, locale)}
      />
    </>
  );
}
