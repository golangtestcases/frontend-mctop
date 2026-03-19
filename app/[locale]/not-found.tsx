import Link from "next/link";
import { PublicSection } from "@/components/layout/public-section";
import { EmptyState } from "@/components/ui/empty-state";
import { ROUTES } from "@/lib/constants/routes";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { validateLocale } from "@/lib/i18n/server";
import { localizePath } from "@/lib/i18n/locale";

interface LocalizedNotFoundProps {
  params: Promise<{ locale: string }>;
}

export default async function LocalizedNotFound({ params }: LocalizedNotFoundProps) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  const dictionary = await getDictionary(locale);

  return (
    <PublicSection>
      <EmptyState
        title={dictionary.notFound.title}
        description={dictionary.notFound.description}
        action={
          <Link
            href={localizePath(ROUTES.home, locale)}
            className="inline-flex rounded-md border border-brand/30 bg-brand/15 px-4 py-2 text-sm font-medium text-brand hover:bg-brand/25"
          >
            {dictionary.notFound.backHome}
          </Link>
        }
      />
    </PublicSection>
  );
}
