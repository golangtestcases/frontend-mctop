import type { PropsWithChildren } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getLocaleFromParams } from "@/lib/i18n/server";

interface PublicLayoutProps extends PropsWithChildren {
  params: Promise<{ locale: string }>;
}

export default async function PublicLayout({ children, params }: PublicLayoutProps) {
  const locale = await getLocaleFromParams(params);
  const dictionary = await getDictionary(locale);

  return (
    <div className="min-h-screen">
      <SiteHeader locale={locale} dictionary={dictionary} />
      <main>{children}</main>
      <SiteFooter locale={locale} dictionary={dictionary} />
    </div>
  );
}
