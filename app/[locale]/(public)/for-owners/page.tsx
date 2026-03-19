import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { PublicSection } from "@/components/layout/public-section";
import { ProductCta } from "@/components/marketing/product-cta";
import { ProductFeatureGrid } from "@/components/marketing/product-feature-grid";
import { ProductWorkflow } from "@/components/marketing/product-workflow";
import { ROUTES } from "@/lib/constants/routes";
import { getProductCopy } from "@/lib/content/product";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { localizePath } from "@/lib/i18n/locale";
import { getLocaleFromParams } from "@/lib/i18n/server";
import { buildMetadata } from "@/lib/utils/metadata";

interface ForOwnersPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: ForOwnersPageProps): Promise<Metadata> {
  const locale = await getLocaleFromParams(params);
  const dictionary = await getDictionary(locale);
  const productCopy = getProductCopy(locale);

  return buildMetadata({
    title: dictionary.navigation.forOwners,
    description: productCopy.ownersPage.description,
    path: ROUTES.forOwners,
    locale,
  });
}

export default async function ForOwnersPage({ params }: ForOwnersPageProps) {
  const locale = await getLocaleFromParams(params);
  const dictionary = await getDictionary(locale);
  const productCopy = getProductCopy(locale);

  return (
    <>
      <PublicSection>
        <PageHeader
          eyebrow={productCopy.ownersPage.eyebrow}
          title={productCopy.ownersPage.title}
          description={productCopy.ownersPage.description}
        />
      </PublicSection>

      <ProductFeatureGrid
        eyebrow={productCopy.ownersPage.outcomes.eyebrow}
        title={productCopy.ownersPage.outcomes.title}
        description={productCopy.ownersPage.outcomes.description}
        items={productCopy.ownersPage.outcomes.items}
      />

      <ProductWorkflow
        eyebrow={productCopy.ownersPage.process.eyebrow}
        title={productCopy.ownersPage.process.title}
        description={productCopy.ownersPage.process.description}
        items={productCopy.ownersPage.process.items}
      />

      <ProductCta
        title={productCopy.ownersPage.cta.title}
        description={productCopy.ownersPage.cta.description}
        primaryLabel={productCopy.ownersPage.cta.primaryLabel}
        primaryHref={localizePath(ROUTES.register, locale)}
        secondaryLabel={dictionary.navigation.login}
        secondaryHref={localizePath(ROUTES.login, locale)}
      />
    </>
  );
}
