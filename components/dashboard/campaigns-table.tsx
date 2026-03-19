import { AppBadge } from "@/components/ui/app-badge";
import { BaseCard } from "@/components/ui/base-card";
import { formatCurrency, formatDateLabel } from "@/lib/utils/format";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import type { DashboardPromotionCampaign } from "@/lib/types";

interface CampaignsTableProps {
  locale: Locale;
  campaigns: DashboardPromotionCampaign[];
  copy: Dictionary["dashboard"];
}

export function CampaignsTable({ locale, campaigns, copy }: CampaignsTableProps) {
  const campaignStatusToBadgeTone: Record<
    DashboardPromotionCampaign["status"],
    "success" | "warning" | "default"
  > = {
    active: "success",
    paused: "warning",
    ended: "default",
  };

  const campaignStatusLabel: Record<DashboardPromotionCampaign["status"], string> = {
    active: copy.campaignActive,
    paused: copy.campaignPaused,
    ended: copy.campaignEnded,
  };

  const channelLabel: Record<DashboardPromotionCampaign["channel"], string> = {
    homepage: copy.campaignPlacementHomepage,
    catalog: copy.campaignPlacementCatalog,
    details: copy.campaignPlacementDetails,
  };

  return (
    <BaseCard title={copy.campaignsTitle} subtitle={copy.campaignsDescription}>
      {campaigns.length ? (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead>
              <tr className="text-foreground/55">
                <th className="pb-3 font-medium">{copy.campaignName}</th>
                <th className="pb-3 font-medium">{copy.campaignPlacement}</th>
                <th className="pb-3 font-medium">{copy.campaignBudget}</th>
                <th className="pb-3 font-medium">{copy.campaignSpent}</th>
                <th className="pb-3 font-medium">{copy.campaignDuration}</th>
                <th className="pb-3 font-medium">{copy.campaignStatus}</th>
              </tr>
            </thead>
            <tbody>
              {campaigns.map((campaign) => (
                <tr key={campaign.id} className="border-t border-border/50">
                  <td className="py-3">
                    <p className="font-medium text-foreground">{campaign.name}</p>
                    <p className="text-xs text-foreground/55">{campaign.serverName}</p>
                  </td>
                  <td className="py-3 text-foreground/80">{channelLabel[campaign.channel]}</td>
                  <td className="py-3 text-foreground">
                    {formatCurrency(campaign.dailyBudgetUsd, locale)}
                  </td>
                  <td className="py-3 text-foreground">{formatCurrency(campaign.spentUsd, locale)}</td>
                  <td className="py-3 text-foreground/80">
                    {formatDateLabel(campaign.startedAt, locale)}
                    {" - "}
                    {campaign.endsAt ? formatDateLabel(campaign.endsAt, locale) : "-"}
                  </td>
                  <td className="py-3">
                    <AppBadge tone={campaignStatusToBadgeTone[campaign.status]}>
                      {campaignStatusLabel[campaign.status]}
                    </AppBadge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-sm text-foreground/65">{copy.campaignsEmpty}</p>
      )}
    </BaseCard>
  );
}
