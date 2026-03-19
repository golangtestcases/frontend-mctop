"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@heroui/react";
import { api } from "@/lib/api/client";
import { ROUTES } from "@/lib/constants/routes";
import type { Locale } from "@/lib/i18n/config";
import { localizePath } from "@/lib/i18n/locale";

interface MockLogoutButtonProps {
  locale: Locale;
  label: string;
}

export function MockLogoutButton({ locale, label }: MockLogoutButtonProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  async function handleLogout(): Promise<void> {
    if (isLoading) {
      return;
    }

    setIsLoading(true);

    try {
      const result = await api.auth.logout();
      if (result.success) {
        router.push(localizePath(ROUTES.login, locale));
        router.refresh();
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Button
      size="sm"
      radius="sm"
      variant="faded"
      color="default"
      isLoading={isLoading}
      onPress={() => {
        void handleLogout();
      }}
    >
      {label}
    </Button>
  );
}
