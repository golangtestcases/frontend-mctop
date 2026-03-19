"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { Button, Input } from "@heroui/react";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import { isPremiumPresentation } from "@/lib/servers/customization";
import { getServerBannerStorageKey } from "@/lib/servers/local-overrides";
import type { DashboardServerCustomizationDraft } from "@/components/forms/server-customization/types";

const ACCEPTED_BANNER_MIME_TYPES = new Set(["image/jpeg", "image/gif"]);
const ACCEPTED_BANNER_EXTENSIONS = [".jpg", ".jpeg", ".gif"];

function isSupportedBannerFile(file: File): boolean {
  if (ACCEPTED_BANNER_MIME_TYPES.has(file.type)) {
    return true;
  }

  const filename = file.name.toLowerCase();
  return ACCEPTED_BANNER_EXTENSIONS.some((extension) => filename.endsWith(extension));
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
        return;
      }

      reject(new Error("Unexpected file payload."));
    };

    reader.onerror = () => {
      reject(reader.error ?? new Error("Failed to read file."));
    };

    reader.readAsDataURL(file);
  });
}

interface MediaSectionProps {
  serverId: string;
  value: DashboardServerCustomizationDraft;
  copy: Dictionary["dashboard"];
  onChange: (next: Partial<DashboardServerCustomizationDraft>) => void;
}

export function MediaSection({ serverId, value, copy, onChange }: MediaSectionProps) {
  const isPremiumMode = isPremiumPresentation(value.presentationMode);
  const bannerStorageKey = getServerBannerStorageKey(serverId);
  const bannerInputRef = useRef<HTMLInputElement>(null);
  const [bannerFileName, setBannerFileName] = useState<string | null>(null);
  const [bannerUploadError, setBannerUploadError] = useState<string | null>(null);

  useEffect(() => {
    try {
      // localStorage[bannerStorageKey] = data URL загруженного banner.jpg/banner.gif для текущего serverId.
      const storedBanner = window.localStorage.getItem(bannerStorageKey);

      if (storedBanner !== null && storedBanner !== value.bannerUrl) {
        onChange({ bannerUrl: storedBanner });
      }
    } catch {
      // Ignore local storage read failures (for example, disabled storage in browser privacy mode).
    }
  }, [bannerStorageKey, onChange, value.bannerUrl]);

  const handleBannerFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.currentTarget.files?.[0];
    event.currentTarget.value = "";

    if (!selectedFile) {
      return;
    }

    if (!isSupportedBannerFile(selectedFile)) {
      setBannerUploadError("Only JPG and GIF files are supported.");
      return;
    }

    try {
      const bannerDataUrl = await readFileAsDataUrl(selectedFile);
      onChange({ bannerUrl: bannerDataUrl });
      setBannerFileName(selectedFile.name);
      setBannerUploadError(null);

      try {
        // localStorage[bannerStorageKey] = data URL баннера (string).
        window.localStorage.setItem(bannerStorageKey, bannerDataUrl);
      } catch {
        setBannerUploadError("Banner preview updated, but local storage is full.");
      }
    } catch {
      setBannerUploadError("Could not read the selected file. Please try another banner.");
    }
  };

  const openBannerPicker = () => {
    bannerInputRef.current?.click();
  };

  const clearBanner = () => {
    onChange({ bannerUrl: "" });
    setBannerFileName(null);
    setBannerUploadError(null);

    try {
      // Удаляем localStorage[bannerStorageKey], если пользователь очистил баннер.
      window.localStorage.removeItem(bannerStorageKey);
    } catch {
      // Ignore local storage cleanup errors.
    }
  };

  return (
    <section className="space-y-3">
      <div>
        <p className="text-sm font-semibold text-foreground">{copy.customizationMediaTitle}</p>
        <p className="text-xs text-foreground/60">{copy.customizationMediaSubtitle}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2 rounded-lg border border-border/65 bg-surface-2/60 p-3">
          <p className="text-sm font-medium text-foreground">{copy.formBannerUrl}</p>
          <input
            ref={bannerInputRef}
            type="file"
            accept=".jpg,.jpeg,.gif,image/jpeg,image/gif"
            className="hidden"
            onChange={(event) => {
              void handleBannerFileChange(event);
            }}
          />
          <div className="flex flex-wrap items-center gap-2">
            <Button color="primary" radius="sm" variant="flat" onPress={openBannerPicker}>
              {copy.formBannerUrl}
            </Button>
            {value.bannerUrl ? (
              <Button radius="sm" variant="light" onPress={clearBanner}>
                Clear
              </Button>
            ) : null}
          </div>
          <p className="text-xs text-foreground/55">JPG and GIF only. Saved in browser local storage.</p>
          {bannerFileName ? (
            <p className="text-xs text-foreground/65">{bannerFileName}</p>
          ) : null}
          {bannerUploadError ? (
            <p className="text-xs text-danger">{bannerUploadError}</p>
          ) : null}
        </div>

        <div className="space-y-1">
          <Input
            label={copy.customizationCardCoverUrl}
            labelPlacement="outside"
            value={value.cardCoverUrl}
            isDisabled={!isPremiumMode}
            onValueChange={(nextValue) => onChange({ cardCoverUrl: nextValue })}
          />
          <p className="text-xs text-foreground/55">{copy.customizationCardCoverHint}</p>
        </div>

        <div className="space-y-1 md:col-span-2">
          <p className="text-sm font-medium text-foreground">{copy.customizationScreenshotGallery}</p>
          <p className="text-xs text-foreground/55">{copy.customizationScreenshotHint}</p>
          <div className="grid gap-3 md:grid-cols-3">
            {value.screenshotUrls.map((url, index) => (
              <Input
                key={`screenshot-${index + 1}`}
                label={`${copy.customizationScreenshotUrl} ${index + 1}`}
                labelPlacement="outside"
                value={url}
                onValueChange={(nextValue) => {
                  const screenshotUrls = [...value.screenshotUrls];
                  screenshotUrls[index] = nextValue;
                  onChange({ screenshotUrls });
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
