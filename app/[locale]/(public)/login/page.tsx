import type { Metadata } from "next";
import { AuthFormShell } from "@/components/forms/auth-form-shell";
import { PageHeader } from "@/components/layout/page-header";
import { PublicSection } from "@/components/layout/public-section";
import { getPublicCopy } from "@/lib/content/public-copy";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getLocaleFromParams } from "@/lib/i18n/server";
import { buildMetadata } from "@/lib/utils/metadata";

interface LoginPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: LoginPageProps): Promise<Metadata> {
  const locale = await getLocaleFromParams(params);
  const dictionary = await getDictionary(locale);
  const publicCopy = getPublicCopy(locale);

  return buildMetadata({
    title: dictionary.auth.loginTitle,
    description: publicCopy.auth.sideDescription,
    path: "/login",
    locale,
    noIndex: true,
  });
}

export default async function LoginPage({ params }: LoginPageProps) {
  const locale = await getLocaleFromParams(params);
  const dictionary = await getDictionary(locale);
  const publicCopy = getPublicCopy(locale);

  return (
    <PublicSection>
      <PageHeader
        eyebrow={dictionary.auth.pageEyebrow}
        title={dictionary.auth.loginTitle}
        description={publicCopy.auth.sideDescription}
      />
      <AuthFormShell mode="login" locale={locale} copy={dictionary.auth} />
    </PublicSection>
  );
}
