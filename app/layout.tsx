import type { Metadata } from "next";
import { cookies } from "next/headers";
import "./globals.css";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/constants/site";
import { buildMetadata } from "@/lib/utils/metadata";
import { AppProviders } from "@/providers/app-providers";
import { DEFAULT_LOCALE, LOCALE_COOKIE_NAME } from "@/lib/i18n/config";
import { isSupportedLocale } from "@/lib/i18n/locale";
import { DEFAULT_THEME, isThemeMode, THEME_COOKIE_NAME } from "@/lib/theme/config";

export const metadata: Metadata = buildMetadata({
  title: SITE_NAME,
  description: SITE_DESCRIPTION,
});

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();

  const localeCookie = cookieStore.get(LOCALE_COOKIE_NAME)?.value;
  const locale = isSupportedLocale(localeCookie) ? localeCookie : DEFAULT_LOCALE;

  const themeCookie = cookieStore.get(THEME_COOKIE_NAME)?.value;
  const theme = isThemeMode(themeCookie) ? themeCookie : DEFAULT_THEME;

  return (
    <html
      lang={locale}
      data-theme={theme}
      className={theme === "dark" ? "dark" : undefined}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <AppProviders initialTheme={theme}>{children}</AppProviders>
      </body>
    </html>
  );
}
