"use client";

import Link from "next/link";
import { type FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Checkbox, Input } from "@heroui/react";
import { BaseCard } from "@/components/ui/base-card";
import { api } from "@/lib/api/client";
import { getPublicCopy } from "@/lib/content/public-copy";
import { ROUTES } from "@/lib/constants/routes";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import { localizePath } from "@/lib/i18n/locale";

interface AuthFormShellProps {
  mode: "login" | "register";
  locale: Locale;
  copy: Dictionary["auth"];
}

export function AuthFormShell({ mode, locale, copy }: AuthFormShellProps) {
  const isLogin = mode === "login";
  const publicCopy = getPublicCopy(locale);
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const content = {
    title: isLogin ? copy.welcomeBack : copy.createAccount,
    subtitle: isLogin ? copy.loginSubtitle : copy.registerSubtitle,
    submitLabel: isLogin ? copy.submitLogin : copy.submitRegister,
    switchLabel: isLogin ? copy.needAccount : copy.alreadyRegistered,
    switchCta: isLogin ? copy.switchToRegister : copy.switchToLogin,
    switchHref: isLogin
      ? localizePath(ROUTES.register, locale)
      : localizePath(ROUTES.login, locale),
    sideTitle: isLogin
      ? publicCopy.auth.loginSideTitle
      : publicCopy.auth.registerSideTitle,
    sideHighlights: isLogin
      ? publicCopy.auth.loginHighlights
      : publicCopy.auth.registerHighlights,
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");
    setIsSubmitting(true);

    try {
      if (isLogin) {
        const result = await api.auth.login({
          email,
          password,
        });

        if (result.success) {
          router.push(localizePath(ROUTES.dashboard, locale));
          router.refresh();
        }
        return;
      }

      const username = String(formData.get("username") ?? "");
      const result = await api.auth.register({
        username,
        email,
        password,
      });

      if (result.success) {
        router.push(localizePath(ROUTES.login, locale));
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="mx-auto grid max-w-4xl gap-4 lg:grid-cols-[1.2fr_0.8fr]">
      <BaseCard title={content.title} subtitle={content.subtitle}>
        <form className="space-y-4" noValidate onSubmit={(event) => void handleSubmit(event)}>
          {!isLogin ? (
            <Input
              name="username"
              autoComplete="username"
              label={copy.username}
              labelPlacement="outside"
              placeholder={copy.usernamePlaceholder}
              radius="sm"
              type="text"
              isRequired
            />
          ) : null}

          <Input
            name="email"
            autoComplete={isLogin ? "email" : "new-email"}
            label={copy.email}
            labelPlacement="outside"
            placeholder={copy.emailPlaceholder}
            radius="sm"
            type="email"
            isRequired
          />

          <Input
            name="password"
            autoComplete={isLogin ? "current-password" : "new-password"}
            label={copy.password}
            labelPlacement="outside"
            placeholder={copy.passwordPlaceholder}
            radius="sm"
            type="password"
            isRequired
          />

          {!isLogin ? (
            <Input
              name="confirmPassword"
              autoComplete="new-password"
              label={publicCopy.auth.confirmPassword}
              labelPlacement="outside"
              placeholder={copy.passwordPlaceholder}
              radius="sm"
              type="password"
              isRequired
            />
          ) : null}

          <div className="flex items-center justify-between gap-2">
            <Checkbox radius="sm" size="sm">
              {isLogin ? copy.rememberMe : publicCopy.auth.agreeTerms}
            </Checkbox>
            {isLogin ? (
              <button type="button" className="text-sm text-brand hover:text-brand/80">
                {copy.forgotPassword}
              </button>
            ) : null}
          </div>

          <Button color="primary" radius="sm" type="submit" className="w-full" isLoading={isSubmitting}>
            {content.submitLabel}
          </Button>

          <p className="text-center text-sm text-foreground/65">
            {content.switchLabel}{" "}
            <Link className="text-brand hover:text-brand/80" href={content.switchHref}>
              {content.switchCta}
            </Link>
          </p>
        </form>
      </BaseCard>

      <BaseCard title={content.sideTitle} subtitle={publicCopy.auth.sideDescription}>
        <ul className="space-y-2 text-sm text-foreground/75">
          {content.sideHighlights.map((highlight) => (
            <li key={highlight} className="flex gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-brand" aria-hidden />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </BaseCard>
    </div>
  );
}
