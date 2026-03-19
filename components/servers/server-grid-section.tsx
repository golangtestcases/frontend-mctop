import { PageHeader } from "@/components/layout/page-header";
import { PublicSection } from "@/components/layout/public-section";
import { ServerCard } from "@/components/servers/server-card";
import { EmptyState } from "@/components/ui/empty-state";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import type { ServerCard as ServerCardType } from "@/lib/types";

interface ServerGridSectionProps {
  locale: Locale;
  dictionary: Dictionary;
  eyebrow: string;
  title: string;
  description: string;
  servers: ServerCardType[];
  emptyTitle?: string;
  emptyDescription?: string;
  className?: string;
}

export function ServerGridSection({
  locale,
  dictionary,
  eyebrow,
  title,
  description,
  servers,
  emptyTitle,
  emptyDescription,
  className,
}: ServerGridSectionProps) {
  return (
    <PublicSection className={className}>
      <PageHeader eyebrow={eyebrow} title={title} description={description} />
      {servers.length ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {servers.map((server) => (
            <ServerCard key={server.id} server={server} locale={locale} dictionary={dictionary} />
          ))}
        </div>
      ) : (
        <EmptyState
          title={emptyTitle ?? dictionary.servers.emptyTitle}
          description={emptyDescription ?? dictionary.servers.emptyDescription}
        />
      )}
    </PublicSection>
  );
}
