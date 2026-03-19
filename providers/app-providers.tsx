"use client";

import type { PropsWithChildren } from "react";
import { HeroUIProvider } from "@heroui/react";
import { ThemeProvider } from "@/providers/theme-provider";
import type { ThemeMode } from "@/lib/theme/config";

interface AppProvidersProps extends PropsWithChildren {
  initialTheme: ThemeMode;
}

export function AppProviders({ children, initialTheme }: AppProvidersProps) {
  return (
    <HeroUIProvider>
      <ThemeProvider initialTheme={initialTheme}>{children}</ThemeProvider>
    </HeroUIProvider>
  );
}
