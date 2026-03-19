"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Button, Input, Switch, Textarea } from "@heroui/react";
import { BrandingSection } from "@/components/forms/server-customization/branding-section";
import { MediaSection } from "@/components/forms/server-customization/media-section";
import { PresentationSection } from "@/components/forms/server-customization/presentation-section";
import { PreviewSection } from "@/components/forms/server-customization/preview-section";
import type { DashboardServerCustomizationDraft } from "@/components/forms/server-customization/types";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import { getServerEditFormStorageKey } from "@/lib/servers/local-overrides";
import type { DashboardServer } from "@/lib/types";

interface DashboardServerEditFormProps {
  server: DashboardServer;
  copy: Dictionary["dashboard"];
  dictionary: Dictionary;
}

interface PersistedServerEditFormDraft {
  serverName: string;
  shortDescription: string;
  voteUrl: string;
  voteRewardLabel: string;
  visibleInRanking: boolean;
  allowVoting: boolean;
  maintenanceMode: boolean;
  customizationDraft: DashboardServerCustomizationDraft;
}

function getScreenshotSlots(server: DashboardServer): string[] {
  const screenshotUrls = server.customization.media.screenshots.map((item) => item.url);
  const requiredSlots = 3;

  if (screenshotUrls.length >= requiredSlots) {
    return screenshotUrls.slice(0, requiredSlots);
  }

  return [...screenshotUrls, ...Array.from({ length: requiredSlots - screenshotUrls.length }, () => "")];
}

function createDefaultEditDraft(
  server: DashboardServer,
  voteRewardLabel: string,
): PersistedServerEditFormDraft {
  return {
    serverName: server.name,
    shortDescription: server.shortDescription,
    voteUrl: `https://vote.mctop.gg/${server.slug}`,
    voteRewardLabel,
    visibleInRanking: true,
    allowVoting: true,
    maintenanceMode: server.status !== "online",
    customizationDraft: {
      iconUrl: server.customization.branding.iconUrl,
      accentColor: server.customization.branding.accentColor,
      promoLine: server.customization.branding.promoLine,
      badgeText: server.customization.branding.badgeText,
      bannerUrl: server.customization.media.bannerUrl,
      cardCoverUrl: server.customization.media.cardCoverUrl,
      screenshotUrls: getScreenshotSlots(server),
      presentationMode: server.customization.presentation.mode,
      highlightStyle: server.customization.presentation.highlightStyle,
      featuredLabel: server.customization.presentation.featuredLabel,
      isFeaturedStylePlaceholder: server.customization.presentation.isFeaturedStylePlaceholder,
    },
  };
}

function isDashboardCustomizationDraft(value: unknown): value is DashboardServerCustomizationDraft {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as Partial<DashboardServerCustomizationDraft>;

  return (
    typeof candidate.iconUrl === "string" &&
    typeof candidate.accentColor === "string" &&
    typeof candidate.promoLine === "string" &&
    typeof candidate.badgeText === "string" &&
    typeof candidate.bannerUrl === "string" &&
    typeof candidate.cardCoverUrl === "string" &&
    Array.isArray(candidate.screenshotUrls) &&
    candidate.screenshotUrls.every((item) => typeof item === "string") &&
    typeof candidate.presentationMode === "string" &&
    typeof candidate.highlightStyle === "string" &&
    typeof candidate.featuredLabel === "string" &&
    typeof candidate.isFeaturedStylePlaceholder === "boolean"
  );
}

function parsePersistedEditDraft(rawValue: string): PersistedServerEditFormDraft | null {
  try {
    const parsed = JSON.parse(rawValue) as Partial<PersistedServerEditFormDraft>;

    if (
      typeof parsed.serverName !== "string" ||
      typeof parsed.shortDescription !== "string" ||
      typeof parsed.voteUrl !== "string" ||
      typeof parsed.voteRewardLabel !== "string" ||
      typeof parsed.visibleInRanking !== "boolean" ||
      typeof parsed.allowVoting !== "boolean" ||
      typeof parsed.maintenanceMode !== "boolean" ||
      !isDashboardCustomizationDraft(parsed.customizationDraft)
    ) {
      return null;
    }

    return parsed as PersistedServerEditFormDraft;
  } catch {
    return null;
  }
}

function getInitialEditDraft(
  storageKey: string,
  server: DashboardServer,
  voteRewardLabel: string,
): PersistedServerEditFormDraft {
  const fallback = createDefaultEditDraft(server, voteRewardLabel);

  if (typeof window === "undefined") {
    return fallback;
  }

  try {
    // localStorage[storageKey] = JSON драфта формы редактирования сервера (все поля текущего экрана).
    const persistedValue = window.localStorage.getItem(storageKey);
    if (!persistedValue) {
      return fallback;
    }

    const parsed = parsePersistedEditDraft(persistedValue);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

export function DashboardServerEditForm({
  server,
  copy,
  dictionary,
}: DashboardServerEditFormProps) {
  const storageKey = getServerEditFormStorageKey(server.id);
  const initialDraft = useMemo(
    () => getInitialEditDraft(storageKey, server, copy.formVoteRewardPlaceholder),
    [copy.formVoteRewardPlaceholder, server, storageKey],
  );

  const [serverName, setServerName] = useState(initialDraft.serverName);
  const [shortDescription, setShortDescription] = useState(initialDraft.shortDescription);
  const [voteUrl, setVoteUrl] = useState(initialDraft.voteUrl);
  const [voteRewardLabel, setVoteRewardLabel] = useState(initialDraft.voteRewardLabel);
  const [visibleInRanking, setVisibleInRanking] = useState(initialDraft.visibleInRanking);
  const [allowVoting, setAllowVoting] = useState(initialDraft.allowVoting);
  const [maintenanceMode, setMaintenanceMode] = useState(initialDraft.maintenanceMode);
  const [saveStatus, setSaveStatus] = useState<"saved" | "error" | null>(null);
  const [customizationDraft, setCustomizationDraft] = useState<DashboardServerCustomizationDraft>(
    initialDraft.customizationDraft,
  );

  const updateDraft = useCallback((next: Partial<DashboardServerCustomizationDraft>) => {
    setCustomizationDraft((previous) => ({ ...previous, ...next }));
  }, []);

  useEffect(() => {
    if (!saveStatus) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setSaveStatus(null);
    }, 2200);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [saveStatus]);

  const formSections = useMemo(
    () => [
      {
        id: "core",
        title: copy.editCoreSettings,
        description: copy.editCoreSettingsSubtitle,
      },
      {
        id: "voting",
        title: copy.editVotingSettings,
        description: copy.editVotingSettingsSubtitle,
      },
      {
        id: "branding",
        title: copy.customizationBrandingTitle,
      },
      {
        id: "media",
        title: copy.customizationMediaTitle,
      },
      {
        id: "presentation",
        title: copy.customizationPresentationTitle,
      },
      {
        id: "visibility",
        title: copy.editVisibilitySettings,
        description: copy.editVisibilitySettingsSubtitle,
      },
      {
        id: "preview",
        title: copy.customizationPreviewTitle,
      },
    ],
    [copy],
  );

  return (
    <form
      className="grid gap-5"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();

        // Нужна ручка для "сохранения настроек сервера из формы редактирования". В сервисе "Dashboard".
        // Пока без backend сохраняем драфт локально.
        const payload: PersistedServerEditFormDraft = {
          serverName,
          shortDescription,
          voteUrl,
          voteRewardLabel,
          visibleInRanking,
          allowVoting,
          maintenanceMode,
          customizationDraft,
        };

        try {
          // localStorage[storageKey] = JSON драфта формы редактирования сервера.
          window.localStorage.setItem(storageKey, JSON.stringify(payload));
          setSaveStatus("saved");
        } catch {
          setSaveStatus("error");
        }
      }}
    >
      {formSections.map((section) => {
        if (section.id === "core") {
          return (
            <section key={section.id} className="space-y-3">
              <div>
                <p className="text-sm font-semibold text-foreground">{section.title}</p>
                <p className="text-xs text-foreground/60">{section.description}</p>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <Input
                  label={copy.formServerName}
                  labelPlacement="outside"
                  value={serverName}
                  onValueChange={setServerName}
                />
                <Input
                  label={copy.formServerSlug}
                  labelPlacement="outside"
                  defaultValue={server.slug}
                  isReadOnly
                />
                <div className="md:col-span-2">
                  <Textarea
                    label={copy.formShortDescription}
                    labelPlacement="outside"
                    minRows={3}
                    value={shortDescription}
                    onValueChange={setShortDescription}
                  />
                </div>
              </div>
            </section>
          );
        }

        if (section.id === "voting") {
          return (
            <section key={section.id} className="space-y-3">
              <div>
                <p className="text-sm font-semibold text-foreground">{section.title}</p>
                <p className="text-xs text-foreground/60">{section.description}</p>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <Input
                  label={copy.formVoteUrl}
                  labelPlacement="outside"
                  value={voteUrl}
                  onValueChange={setVoteUrl}
                />
                <Input
                  label={copy.formVoteRewardLabel}
                  labelPlacement="outside"
                  value={voteRewardLabel}
                  onValueChange={setVoteRewardLabel}
                />
              </div>
            </section>
          );
        }

        if (section.id === "branding") {
          return (
            <BrandingSection
              key={section.id}
              value={customizationDraft}
              copy={copy}
              onChange={updateDraft}
            />
          );
        }

        if (section.id === "media") {
          return (
            <MediaSection
              key={section.id}
              serverId={server.id}
              value={customizationDraft}
              copy={copy}
              onChange={updateDraft}
            />
          );
        }

        if (section.id === "presentation") {
          return (
            <PresentationSection
              key={section.id}
              value={customizationDraft}
              copy={copy}
              onChange={updateDraft}
            />
          );
        }

        if (section.id === "visibility") {
          return (
            <section key={section.id} className="space-y-3">
              <div>
                <p className="text-sm font-semibold text-foreground">{section.title}</p>
                <p className="text-xs text-foreground/60">{section.description}</p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <Switch isSelected={visibleInRanking} onValueChange={setVisibleInRanking}>
                  {copy.formVisibleInRanking}
                </Switch>
                <Switch isSelected={allowVoting} onValueChange={setAllowVoting}>
                  {copy.formAllowVoting}
                </Switch>
                <Switch isSelected={maintenanceMode} onValueChange={setMaintenanceMode}>
                  {copy.formMaintenance}
                </Switch>
              </div>
            </section>
          );
        }

        return (
          <PreviewSection
            key={section.id}
            server={{
              ...server,
              name: serverName,
            }}
            shortDescription={shortDescription}
            draft={customizationDraft}
            dictionary={dictionary}
            copy={copy}
          />
        );
      })}

      <div>
        <Button color="primary" radius="sm" type="submit">
          {copy.formSaveChanges}
        </Button>
        {saveStatus === "saved" ? (
          <p className="mt-2 text-xs text-success">Saved locally in this browser.</p>
        ) : null}
        {saveStatus === "error" ? (
          <p className="mt-2 text-xs text-danger">Could not save locally. Browser storage may be unavailable.</p>
        ) : null}
      </div>
    </form>
  );
}
