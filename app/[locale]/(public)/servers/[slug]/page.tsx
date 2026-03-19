import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { PublicSection } from "@/components/layout/public-section";
import { SimilarServers } from "@/components/servers/similar-servers";
import { ServerDetailsPanel } from "@/components/servers/server-details-panel";
import { api } from "@/lib/api/client";
import { getPublicCopy } from "@/lib/content/public-copy";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { validateLocale } from "@/lib/i18n/server";
import { buildMetadata } from "@/lib/utils/metadata";

interface ServerDetailPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

function similarityScore(
  currentModes: string[],
  currentCategories: string[],
  currentCountry: string,
  compared: { modes: string[]; categories: string[]; country: string },
): number {
  let score = 0;

  currentModes.forEach((mode) => {
    if (compared.modes.includes(mode)) {
      score += 2;
    }
  });

  currentCategories.forEach((category) => {
    if (compared.categories.includes(category)) {
      score += 2;
    }
  });

  if (currentCountry === compared.country) {
    score += 1;
  }

  return score;
}

export async function generateMetadata({
  params,
}: ServerDetailPageProps): Promise<Metadata> {
  const { slug, locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  const dictionary = await getDictionary(locale);
  const server = await api.servers.getServerDetails(slug);

  if (!server) {
    return buildMetadata({
      title: dictionary.servers.notFoundTitle,
      path: `/servers/${slug}`,
      locale,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: server.name,
    description: server.shortDescription,
    path: `/servers/${slug}`,
    locale,
  });
}

export default async function ServerDetailPage({ params }: ServerDetailPageProps) {
  const { slug, locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  const dictionary = await getDictionary(locale);
  const publicCopy = getPublicCopy(locale);
  const server = await api.servers.getServerDetails(slug);

  if (!server) {
    notFound();
  }

  const related = (await api.servers.getServerCards({ sortBy: "trending" }))
    .filter((card) => card.slug !== server.slug)
    .sort((left, right) => {
      const leftScore = similarityScore(
        server.modes.map((mode) => mode.id),
        server.categories.map((category) => category.id),
        server.country,
        {
          modes: left.modes.map((mode) => mode.id),
          categories: left.categories.map((category) => category.id),
          country: left.country,
        },
      );
      const rightScore = similarityScore(
        server.modes.map((mode) => mode.id),
        server.categories.map((category) => category.id),
        server.country,
        {
          modes: right.modes.map((mode) => mode.id),
          categories: right.categories.map((category) => category.id),
          country: right.country,
        },
      );

      return rightScore - leftScore;
    })
    .slice(0, 3);

  return (
    <PublicSection>
      <PageHeader
        eyebrow={dictionary.servers.detailsEyebrow}
        title={server.name}
        description={dictionary.servers.detailsDescription}
      />
      <ServerDetailsPanel locale={locale} server={server} dictionary={dictionary} copy={publicCopy.details} />
      <SimilarServers locale={locale} dictionary={dictionary} copy={publicCopy.details} servers={related} />
    </PublicSection>
  );
}
