import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { DEFAULT_LOCALE, LOCALE_COOKIE_NAME, ONE_YEAR_IN_SECONDS } from "@/lib/i18n/config";
import { getLocaleFromPathname, localizePath, resolvePreferredLocale } from "@/lib/i18n/locale";

const PUBLIC_FILE = /\.(.*)$/;

function shouldBypassProxy(pathname: string): boolean {
  if (pathname.startsWith("/_next")) {
    return true;
  }

  if (pathname.startsWith("/api")) {
    return true;
  }

  if (pathname === "/favicon.ico" || pathname === "/robots.txt" || pathname === "/sitemap.xml") {
    return true;
  }

  return PUBLIC_FILE.test(pathname);
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (shouldBypassProxy(pathname)) {
    return NextResponse.next();
  }

  const localeFromPath = getLocaleFromPathname(pathname);
  if (localeFromPath) {
    const response = NextResponse.next();
    const currentCookieLocale = request.cookies.get(LOCALE_COOKIE_NAME)?.value;

    if (currentCookieLocale !== localeFromPath) {
      response.cookies.set(LOCALE_COOKIE_NAME, localeFromPath, {
        path: "/",
        maxAge: ONE_YEAR_IN_SECONDS,
        sameSite: "lax",
      });
    }

    return response;
  }

  const resolvedLocale = resolvePreferredLocale({
    pathname,
    cookieLocale: request.cookies.get(LOCALE_COOKIE_NAME)?.value,
    acceptLanguage: request.headers.get("accept-language"),
  });

  const redirectUrl = request.nextUrl.clone();
  redirectUrl.pathname = localizePath(pathname, resolvedLocale || DEFAULT_LOCALE);
  redirectUrl.search = search;

  const response = NextResponse.redirect(redirectUrl);
  response.cookies.set(LOCALE_COOKIE_NAME, resolvedLocale, {
    path: "/",
    maxAge: ONE_YEAR_IN_SECONDS,
    sameSite: "lax",
  });

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)"],
};
