import type { Metadata } from "next";
import { AuthFormShell } from "@/components/forms/auth-form-shell";
import { PageHeader } from "@/components/layout/page-header";
import { PublicSection } from "@/components/layout/public-section";
import { getPublicCopy } from "@/lib/content/public-copy";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getLocaleFromParams } from "@/lib/i18n/server";
import { buildMetadata } from "@/lib/utils/metadata";

interface RegisterPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: RegisterPageProps): Promise<Metadata> {
  const locale = await getLocaleFromParams(params);
  const dictionary = await getDictionary(locale);
  const publicCopy = getPublicCopy(locale);

  return buildMetadata({
    title: dictionary.auth.registerTitle,
    description: publicCopy.auth.sideDescription,
    path: "/register",
    locale,
    noIndex: true,
  });
}

export default async function RegisterPage({ params }: RegisterPageProps) {
  const locale = await getLocaleFromParams(params);
  const dictionary = await getDictionary(locale);
  const publicCopy = getPublicCopy(locale);

  return (
    <PublicSection>
      <PageHeader
        eyebrow={dictionary.auth.pageEyebrow}
        title={dictionary.auth.registerTitle}
        description={publicCopy.auth.sideDescription}
      />
      <AuthFormShell mode="register" locale={locale} copy={dictionary.auth} />
    </PublicSection>
  );
}
