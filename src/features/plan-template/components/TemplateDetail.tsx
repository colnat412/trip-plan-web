"use client";
import { PAGE_TITLE_SIZE } from '@/base/theme/layout';
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Stack, Typography } from "@mui/material";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import { useLocale, useTranslations } from "next-intl";
import {
  AppPageContainer,
  AppBackHeader,
  AppButton,
} from "@/base/components/ui";
import AppBottomActionBar from "@/base/components/ui/AppBottomActionBar";
import AppErrorState from "@/base/components/ui/AppErrorState";
import { formatCurrency } from "@/base/utils";
import { normalizeActivityCategory } from "@/base/constants";
import AddTemplatePlaceDialog, {
  type TemplatePlaceSeed,
} from "./AddTemplatePlaceDialog";
import type { TemplateDetailData } from "../types";
import TemplateBanner from "./TemplateBanner";
import { DETAIL_CONTENT_WIDTH, PAGE_SPACING } from '@/base/theme/layout';
import TemplateItinerary from "./TemplateItinerary";
import CopyTemplateDialog from "./CopyTemplateDialog";
import {
  TemplateSaveProvider,
  TemplateSaveButton,
} from "./TemplateSaveControls";
interface TemplateDetailProps {
  detail: TemplateDetailData | null;
  status: number;
  backHref?: "/explore" | "/templates";
}
export default function TemplateDetail({
  detail,
  status,
  backHref = "/templates",
}: TemplateDetailProps) {
  const locale = useLocale();
  const router = useRouter();
  const t = useTranslations("planTemplate");
  const [copyOpen, setCopyOpen] = useState(false);
  const [placeToAdd, setPlaceToAdd] = useState<TemplatePlaceSeed | null>(null);
  const backLabel = t(
    backHref === "/explore" ? "backToExplore" : "backToLibrary",
  );
  return (
    <AppPageContainer
      floatingAction={
        detail ? (
          <AppBottomActionBar>
            <AppButton
              intent="primary"
              size="medium"
              wrapLabel
              onClick={() => setCopyOpen(true)}
              sx={{ flex: 1, minWidth: 0 }}
            >
              {t("use")}
            </AppButton>
          </AppBottomActionBar>
        ) : undefined
      }
    >
      <Stack
        useFlexGap
        sx={{
          width: "100%",
          gap: PAGE_SPACING,
          minWidth: 0,
          overflowWrap: "anywhere",
        }}
      >
        {!detail ? (
          <>
            <AppBackHeader
              title={t("itinerary")}
              backHref={backHref}
              backLabel={backLabel}
              titleAlign="left"
            />
            <AppErrorState
              variant={
                status === 404
                  ? "notFound"
                  : status === 403
                    ? "forbidden"
                    : "load"
              }
              onRetry={() => router.refresh()}
            />
          </>
        ) : (
          <TemplateSaveProvider
            key={detail.template.id}
            ids={[detail.template.id]}
          >
            <AppBackHeader
              title={t("itinerary")}
              headingComponent="h2"
              backHref={backHref}
              backLabel={backLabel}
              titleAlign="left"
              actions={
                <TemplateSaveButton
                  id={detail.template.id}
                  likeCount={detail.template.likeCount}
                  iconOnly
                  showCount
                />
              }
            />
            <Stack useFlexGap sx={{ width: "100%", maxWidth: DETAIL_CONTENT_WIDTH, minWidth: 0, gap: PAGE_SPACING }}>
              <TemplateBanner
                src={detail.template.coverUrl}
                title={detail.template.title}
              />
              <Stack spacing={1} useFlexGap sx={{ minWidth: 0 }}>
                <Typography
                  component="h1"
                  sx={{
                    fontSize: PAGE_TITLE_SIZE,
                    fontWeight: 800,
                    lineHeight: 1.3,
                  }}
                >
                  {detail.template.title}
                </Typography>
                <Stack direction="row" spacing={0.75} useFlexGap sx={{ alignItems: "flex-start", minWidth: 0 }}>
                  <PlaceOutlinedIcon fontSize="small" sx={{ color: "text.secondary", flexShrink: 0 }} />
                  <Typography variant="body2" sx={{ fontWeight: 600, minWidth: 0 }}>
                    {detail.template.destination}
                  </Typography>
                </Stack>
                <Typography variant="body2" color="text.secondary">
                  {t("durationNightsLabel", {
                    days: detail.template.durationDays,
                    nights: Math.max(0, detail.template.durationDays - 1),
                  })}{" "}
                  ·{" "}
                  {t("activityLabel", {
                    count: detail.snapshot.days.reduce(
                      (total, day) => total + day.activities.length,
                      0,
                    ),
                  })}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {detail.template.sourceType === "ADMIN" ? t("recommended") : null}{detail.template.sourceType === "ADMIN" ? " · " : null}
                  {t("author", {
                    name: detail.template.authorName,
                    count: detail.template.usageCount,
                  })}
                </Typography>
                {detail.template.description?.trim() && (
                  <Typography variant="body2" sx={{ whiteSpace: "pre-wrap" }}>
                    {detail.template.description}
                  </Typography>
                )}
                <Stack
                  direction="row"
                  sx={{ flexWrap: "wrap", alignItems: "baseline", gap: 1 }}
                >
                  <Typography variant="body2" color="text.secondary">
                    {t("cost")}:
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: 18,
                      fontWeight: 700,
                      color: "primary.main",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {formatCurrency(
                      detail.template.estimatedCost,
                      detail.template.currency,
                      locale,
                    )}
                  </Typography>
                </Stack>
              </Stack>
              <TemplateItinerary
                snapshot={detail.snapshot}
                currency={detail.template.currency}
                templateId={detail.template.id}
                templateVersion={detail.template.contentVersion}
                onRefreshTemplate={() => router.refresh()}
                onChoosePlace={(activity) =>
                  setPlaceToAdd({
                    title: activity.title,
                    location: activity.location ?? undefined,
                    category: normalizeActivityCategory(activity.category),
                  })
                }
              />
            </Stack>
            <CopyTemplateDialog
              key={`${detail.template.id}:${detail.template.contentVersion}`}
              template={detail.template}
              open={copyOpen}
              onClose={() => setCopyOpen(false)}
            />
            {placeToAdd && (
              <AddTemplatePlaceDialog
                place={placeToAdd}
                templateId={detail.template.id}
                onClose={() => setPlaceToAdd(null)}
              />
            )}
          </TemplateSaveProvider>
        )}
      </Stack>
    </AppPageContainer>
  );
}
