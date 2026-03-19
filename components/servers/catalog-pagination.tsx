import Link from "next/link";
import { cn } from "@/lib/utils/cn";
import type { LocalizedServerUiCopy } from "@/lib/content/public-copy";

interface CatalogPaginationProps {
  page: number;
  totalPages: number;
  hrefForPage: (page: number) => string;
  copy: LocalizedServerUiCopy["catalog"];
}

function getVisiblePages(page: number, totalPages: number): number[] {
  const pages = new Set<number>([1, totalPages, page - 1, page, page + 1]);
  return [...pages].filter((value) => value >= 1 && value <= totalPages).sort((a, b) => a - b);
}

export function CatalogPagination({
  page,
  totalPages,
  hrefForPage,
  copy,
}: CatalogPaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const pages = getVisiblePages(page, totalPages);

  return (
    <nav
      className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border/70 bg-surface-1/70 p-3 text-sm"
      aria-label={copy.pageLabel}
    >
      <span className="text-foreground/65">
        {copy.pageLabel} {page} / {totalPages}
      </span>

      <div className="flex items-center gap-2">
        <Link
          href={hrefForPage(Math.max(page - 1, 1))}
          className={cn(
            "rounded-md border border-border/70 px-3 py-1.5 text-foreground/75",
            page <= 1 ? "pointer-events-none opacity-45" : "hover:text-foreground",
          )}
        >
          {copy.previousLabel}
        </Link>

        {pages.map((pageNumber) => (
          <Link
            key={pageNumber}
            href={hrefForPage(pageNumber)}
            aria-current={pageNumber === page ? "page" : undefined}
            className={cn(
              "rounded-md border px-3 py-1.5",
              pageNumber === page
                ? "border-brand/45 bg-brand/20 text-brand"
                : "border-border/70 text-foreground/75 hover:text-foreground",
            )}
          >
            {pageNumber}
          </Link>
        ))}

        <Link
          href={hrefForPage(Math.min(page + 1, totalPages))}
          className={cn(
            "rounded-md border border-border/70 px-3 py-1.5 text-foreground/75",
            page >= totalPages ? "pointer-events-none opacity-45" : "hover:text-foreground",
          )}
        >
          {copy.nextLabel}
        </Link>
      </div>
    </nav>
  );
}
