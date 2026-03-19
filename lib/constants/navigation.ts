import { ROUTES } from "@/lib/constants/routes";
import { localizePath } from "@/lib/i18n/locale";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import type { NavItem } from "@/lib/types";

export function getPublicNavItems(locale: Locale, dictionary: Dictionary): NavItem[] {
  return [
    {
      label: dictionary.navigation.home,
      href: localizePath(ROUTES.home, locale),
      match: "exact",
    },
    {
      label: dictionary.navigation.features,
      href: localizePath(ROUTES.features, locale),
      match: "prefix",
    },
    {
      label: dictionary.navigation.forOwners,
      href: localizePath(ROUTES.forOwners, locale),
      match: "prefix",
    },
    {
      label: dictionary.navigation.servers,
      href: localizePath(ROUTES.servers, locale),
      match: "prefix",
    },
  ];
}

export function getDashboardNavItems(locale: Locale, dictionary: Dictionary): NavItem[] {
  return [
    {
      label: dictionary.dashboard.overviewTitle,
      href: localizePath(ROUTES.dashboard, locale),
      match: "exact",
    },
    {
      label: dictionary.navigation.servers,
      href: localizePath(ROUTES.dashboardServers, locale),
      match: "prefix",
    },
    {
      label: dictionary.dashboard.profileTitle,
      href: localizePath(ROUTES.dashboardProfile, locale),
      match: "prefix",
    },
    {
      label: dictionary.dashboard.paymentsTitle,
      href: localizePath(ROUTES.dashboardPayments, locale),
      match: "prefix",
    },
  ];
}

export function getAdminNavItems(locale: Locale, dictionary: Dictionary): NavItem[] {
  return [
    {
      label: dictionary.navigation.admin,
      href: localizePath(ROUTES.admin, locale),
      match: "exact",
    },
    {
      label: dictionary.admin.serversTitle,
      href: localizePath(ROUTES.adminServers, locale),
      match: "prefix",
    },
  ];
}
