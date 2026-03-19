import type { PropsWithChildren } from "react";
import { DashboardSidebar } from "@/components/layout/dashboard-sidebar";
import { DashboardTopbar } from "@/components/layout/dashboard-topbar";
import { api } from "@/lib/api/client";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getLocaleFromParams } from "@/lib/i18n/server";
import type { User } from "@/lib/types";

const guestUser: User = {
  id: "usr_guest",
  username: "guest",
  displayName: "Guest User",
  email: "guest@example.com",
  avatarUrl: "",
  country: "US",
  role: "guest",
  verified: false,
  joinedAt: new Date("2026-01-01").toISOString(),
  favoriteServerIds: [],
};

interface DashboardLayoutProps extends PropsWithChildren {
  params: Promise<{ locale: string }>;
}

export default async function DashboardLayout({
  children,
  params,
}: DashboardLayoutProps) {
  const locale = await getLocaleFromParams(params);
  const dictionary = await getDictionary(locale);
  const sessionUser = await api.auth.getSessionUser();
  const user = sessionUser ?? guestUser;

  return (
    <div className="mx-auto w-full max-w-[1400px] px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 lg:flex-row">
        <DashboardSidebar user={user} locale={locale} dictionary={dictionary} />
        <section className="min-w-0 flex-1">
          <DashboardTopbar user={user} locale={locale} dictionary={dictionary} />
          {children}
        </section>
      </div>
    </div>
  );
}
