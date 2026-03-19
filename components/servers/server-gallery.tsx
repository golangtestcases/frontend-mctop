import type { CSSProperties } from "react";
import { BaseCard } from "@/components/ui/base-card";
import type { LocalizedServerUiCopy } from "@/lib/content/public-copy";
import type { ServerScreenshot } from "@/lib/types";

interface ServerGalleryProps {
  screenshots: ServerScreenshot[];
  copy: LocalizedServerUiCopy["details"];
}

export function ServerGallery({ screenshots, copy }: ServerGalleryProps) {
  return (
    <BaseCard title={copy.galleryTitle} subtitle={copy.galleryDescription}>
      <div className="grid gap-3 sm:grid-cols-2">
        {screenshots.length ? (
          screenshots.map((screenshot, index) => (
            <div
              key={screenshot.id}
              className="relative overflow-hidden rounded-lg border border-border/70 bg-surface-2/70 p-4"
            >
              <div
                className="aspect-video rounded-md border border-border/60"
                style={
                  {
                    backgroundImage: `linear-gradient(145deg, rgba(0, 0, 0, 0.22), rgba(0, 0, 0, 0.08)), url(${screenshot.url})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  } satisfies CSSProperties
                }
              />
              <p className="mt-2 text-xs text-foreground/50">
                {screenshot.caption ?? `${copy.screenshotLabel} ${index + 1}`}
              </p>
            </div>
          ))
        ) : (
          <div className="rounded-lg border border-border/70 bg-surface-2/70 p-4 text-sm text-foreground/65">
            {copy.noScreenshots}
          </div>
        )}
      </div>
    </BaseCard>
  );
}
