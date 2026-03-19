import { AppBadge } from "@/components/ui/app-badge";
import { BaseCard } from "@/components/ui/base-card";
import { formatCurrency, formatDateLabel } from "@/lib/utils/format";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import type { DashboardInvoice } from "@/lib/types";

interface InvoicesTableProps {
  locale: Locale;
  invoices: DashboardInvoice[];
  copy: Dictionary["dashboard"];
}

export function InvoicesTable({ locale, invoices, copy }: InvoicesTableProps) {
  const invoiceStatusToBadgeTone: Record<
    DashboardInvoice["status"],
    "success" | "warning" | "danger"
  > = {
    paid: "success",
    pending: "warning",
    overdue: "danger",
  };

  const invoiceStatusLabel: Record<DashboardInvoice["status"], string> = {
    paid: copy.invoicePaid,
    pending: copy.invoicePending,
    overdue: copy.invoiceOverdue,
  };

  return (
    <BaseCard title={copy.invoicesTitle} subtitle={copy.invoicesDescription}>
      {invoices.length ? (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="text-foreground/55">
                <th className="pb-3 font-medium">{copy.invoiceId}</th>
                <th className="pb-3 font-medium">{copy.invoiceServer}</th>
                <th className="pb-3 font-medium">{copy.invoiceAmount}</th>
                <th className="pb-3 font-medium">{copy.invoiceIssuedAt}</th>
                <th className="pb-3 font-medium">{copy.invoiceDueAt}</th>
                <th className="pb-3 font-medium">{copy.invoiceStatus}</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((invoice) => (
                <tr key={invoice.id} className="border-t border-border/50">
                  <td className="py-3 font-medium text-foreground">{invoice.id}</td>
                  <td className="py-3">
                    <p className="text-foreground">{invoice.serverName}</p>
                    <p className="text-xs text-foreground/55">{invoice.description}</p>
                  </td>
                  <td className="py-3 text-foreground">{formatCurrency(invoice.amountUsd, locale)}</td>
                  <td className="py-3 text-foreground/80">
                    {formatDateLabel(invoice.issuedAt, locale)}
                  </td>
                  <td className="py-3 text-foreground/80">{formatDateLabel(invoice.dueAt, locale)}</td>
                  <td className="py-3">
                    <AppBadge tone={invoiceStatusToBadgeTone[invoice.status]}>
                      {invoiceStatusLabel[invoice.status]}
                    </AppBadge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-sm text-foreground/65">{copy.invoicesEmpty}</p>
      )}
    </BaseCard>
  );
}
