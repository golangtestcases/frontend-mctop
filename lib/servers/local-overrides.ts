import { buildCustomizationPreview } from "@/lib/servers/customization";
import type { ServerCustomization } from "@/lib/types";

// Локальное хранилище: "mctop:dashboard:server:hero-banner:<serverId>" -> data URL баннера (string) для предпросмотра без backend.
const HERO_BANNER_STORAGE_KEY_PREFIX = "mctop:dashboard:server:hero-banner";
// Локальное хранилище: "mctop:dashboard:server:edit-form:<serverId>" -> сериализованный JSON драфта формы редактирования сервера.
const EDIT_FORM_STORAGE_KEY_PREFIX = "mctop:dashboard:server:edit-form";

interface PersistedEditFormLike {
  customizationDraft?: {
    bannerUrl?: unknown;
  };
}

export function getServerBannerStorageKey(serverId: string): string {
  return `${HERO_BANNER_STORAGE_KEY_PREFIX}:${serverId}`;
}

export function getServerEditFormStorageKey(serverId: string): string {
  return `${EDIT_FORM_STORAGE_KEY_PREFIX}:${serverId}`;
}

export function readLocalServerBannerOverride(serverId: string): string | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    // Читаем прямое значение баннера, сохраненное в блоке "Медиа".
    const directBannerValue = window.localStorage.getItem(getServerBannerStorageKey(serverId));
    if (directBannerValue !== null) {
      return directBannerValue;
    }
  } catch {
    // Ignore local storage read failures.
  }

  try {
    // Фолбэк: читаем баннер из сохраненного драфта общей формы редактирования сервера.
    const persistedFormValue = window.localStorage.getItem(getServerEditFormStorageKey(serverId));
    if (!persistedFormValue) {
      return null;
    }

    const parsed = JSON.parse(persistedFormValue) as PersistedEditFormLike;
    const bannerValue = parsed.customizationDraft?.bannerUrl;

    return typeof bannerValue === "string" ? bannerValue : null;
  } catch {
    return null;
  }
}

export function withBannerOverride(
  customization: ServerCustomization,
  bannerUrl: string,
): ServerCustomization {
  const baseCustomization = {
    branding: customization.branding,
    media: {
      ...customization.media,
      bannerUrl,
    },
    presentation: customization.presentation,
  };

  return {
    ...baseCustomization,
    preview: buildCustomizationPreview(baseCustomization),
  };
}
