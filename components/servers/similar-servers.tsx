import { PageHeader } from "@/components/layout/page-header";
import { ServerCard } from "@/components/servers/server-card";
import { EmptyState } from "@/components/ui/empty-state";
import type { LocalizedServerUiCopy } from "@/lib/content/public-copy";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import type { ServerCard as ServerCardType } from "@/lib/types";

interface SimilarServersProps {
  locale: Locale;
  dictionary: Dictionary;
  copy: LocalizedServerUiCopy["details"];
  servers: ServerCardType[];
}

export function SimilarServers({
  locale,
  dictionary,
  copy,
  servers,
}: SimilarServersProps) {
  return (
    <section className="mt-8">
      <PageHeader
        eyebrow={dictionary.servers.pageEyebrow}
        title={copy.similarTitle}
        description={copy.similarDescription}
      />

      {servers.length ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {servers.map((server) => (
            <ServerCard key={server.id} server={server} locale={locale} dictionary={dictionary} />
          ))}
        </div>
      ) : (
        <EmptyState
          title={dictionary.servers.emptyTitle}
          description={dictionary.servers.emptyDescription}
        />
      )}
    </section>
  );
}
