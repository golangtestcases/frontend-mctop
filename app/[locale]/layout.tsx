import type { PropsWithChildren } from "react";
import { notFound } from "next/navigation";
import { SUPPORTED_LOCALES } from "@/lib/i18n/config";
import { isSupportedLocale } from "@/lib/i18n/locale";

interface LocaleLayoutProps extends PropsWithChildren {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!isSupportedLocale(locale)) {
    notFound();
  }

  return <div lang={locale}>{children}</div>;
}
