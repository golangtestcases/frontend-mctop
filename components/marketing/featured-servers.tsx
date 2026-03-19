import { PublicSection } from "@/components/layout/public-section";
import { PageHeader } from "@/components/layout/page-header";
import { ServerCard } from "@/components/servers/server-card";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import type { ServerCard as ServerCardType } from "@/lib/types";

interface FeaturedServersProps {
  locale: Locale;
  dictionary: Dictionary;
  servers: ServerCardType[];
}

export function FeaturedServers({ locale, dictionary, servers }: FeaturedServersProps) {
  return (
    <PublicSection className="pt-6">
      <PageHeader
        eyebrow={dictionary.home.featuredEyebrow}
        title={dictionary.home.featuredTitle}
        description={dictionary.home.featuredDescription}
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {servers.map((server) => (
          <ServerCard key={server.id} server={server} locale={locale} dictionary={dictionary} />
        ))}
      </div>
    </PublicSection>
  );
}
