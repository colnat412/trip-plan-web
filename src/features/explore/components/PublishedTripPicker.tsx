"use client";
import { IconButton, InputAdornment, Stack, Tooltip, Typography } from "@mui/material";
import MyLocationRoundedIcon from "@mui/icons-material/MyLocationRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import AppsRoundedIcon from "@mui/icons-material/AppsRounded";
import { useTranslations } from "next-intl";
import { AppButton, AppFilterChip, AppLoadingIndicator, AppTextField } from "@/base/components/ui";
import { PLACE_CATEGORIES, type ExploreItinerary, type PlaceCategory } from "../types";
import type useExplorePlaces from "../hooks/useExplorePlaces";
import ExploreItineraryCard from "./ExploreItineraryCard";
import { TemplateSaveProvider } from "@/features/plan-template/components/TemplateSaveControls";
import { compactTouchTarget } from "@/base/theme/interactions";
import { CATEGORY_CONFIG, type ActivityCategory } from "@/base/constants/category.constants";
import { compactFilterChipSx, compactSearchFieldSx } from "@/base/theme/control-density";

const PLACE_CATEGORY_MAPPING = {
  SIGHT: 'VISIT',
  FOOD: 'FOOD_BEVERAGE',
  STAY: 'ACCOMMODATION',
  OTHER: 'OTHER',
} satisfies Record<PlaceCategory, ActivityCategory>;

interface PublishedTripPickerProps {
  model: ReturnType<typeof useExplorePlaces>;
  onChoose: (trip: ExploreItinerary) => void;
  onLocate: () => void;
  locating: boolean;
}
const PublishedTripPicker = ({ model, onChoose, onLocate, locating }: PublishedTripPickerProps) => {
  const t = useTranslations("explore");
  const tCategory = useTranslations("expense.categories");
  return (
        <Stack spacing={1} useFlexGap sx={{ minWidth: 0 }}>
          <Stack component="section" aria-label={t("searchPublished")} spacing={0.5} useFlexGap
            sx={{ display: { xs: "flex", md: "none" }, minWidth: 0 }}>
            <Stack direction="row" spacing={0.75} useFlexGap sx={{ alignItems: "center", minWidth: 0 }}>
            <AppTextField placeholder={t('searchPublished')} size="small" variantType="search" value={model.search}
              onChange={event => model.changeSearch(event.target.value)}
              slotProps={{
                htmlInput: { maxLength: 200, 'aria-label': t('searchPublished') },
                input: { startAdornment: <InputAdornment position="start"><SearchRoundedIcon sx={{ color: "text.secondary", fontSize: 18 }} /></InputAdornment> },
              }} sx={{ ...compactSearchFieldSx, flex: 1, minWidth: 0 }} />
              <Tooltip title={t(locating ? "locating" : "currentLocation")}>
                <span style={{ display: "flex" }}><IconButton aria-label={t(locating ? "locating" : "currentLocation")} disabled={locating} onClick={onLocate}
                  aria-busy={locating}
                  sx={{ ...compactTouchTarget, width: 36, height: 36, minWidth: 36, minHeight: 36, p: 0.5, bgcolor: "background.paper", border: 1, borderColor: "divider", borderRadius: "var(--app-radius-control)",
                    "&::before": { ...compactTouchTarget["&::before"], top: -4, bottom: -4, insetInline: -4 },
                    "&:hover, &.Mui-disabled": { bgcolor: "background.paper" } }}>{locating ? <AppLoadingIndicator /> : <MyLocationRoundedIcon sx={{ fontSize: 18 }} />}</IconButton></span>
              </Tooltip>
            </Stack>
          <Stack
            direction="row"
            spacing={1}
            useFlexGap
            role="group" aria-label={t("filters")}
            sx={{ overflowX: "auto", minWidth: 0, py: 0.75, overscrollBehaviorX: "contain" }}
          >
            <AppFilterChip
              compact
              sx={{ ...compactFilterChipSx, '& .MuiChip-icon': { fontSize: 16 } }}
              label={t("all")}
              icon={<AppsRoundedIcon />}
              selected={!model.category}
              onClick={() => model.changeCategory("")}
            />
            {PLACE_CATEGORIES.map((category) => {
              const activityCategory = PLACE_CATEGORY_MAPPING[category];
              return (
                <AppFilterChip
                  compact
                  key={category}
                  label={tCategory(activityCategory)}
                  icon={CATEGORY_CONFIG[activityCategory].icon}
                  sx={{ ...compactFilterChipSx, fontWeight: model.category === category ? 700 : 600, '& .MuiChip-icon': { fontSize: 16 } }}
                  selected={model.category === category}
                  onClick={() => model.changeCategory(category)}
                />
              );
            })}
          </Stack>
          </Stack>
          {model.loading && <AppLoadingIndicator />}
          {model.query.error && (
            <AppButton
              intent="secondary"
              onClick={() => void model.query.refetch()}
            >
              {t("retry")}
            </AppButton>
          )}
          {!model.loading && !model.query.error && !model.items.length && (
            <Typography variant="body2">{t("emptyPlans")}</Typography>
          )}
          {Boolean(model.items.length) && <TemplateSaveProvider ids={model.items.map((trip) => trip.id)}>
          <Stack direction="row" spacing={1} useFlexGap
            role="region" aria-label={t("communityTrips")} tabIndex={0}
            sx={{ overflowX: "auto", minWidth: 0, px: { xs: 0, md: 0.5 },
              pt: { xs: 0, md: 0.5 }, pb: { xs: 0.5, md: 1 }, scrollSnapType: "x proximity",
              "&:focus-visible": { outline: "2px solid", outlineColor: "primary.main", outlineOffset: -2 } }}>
            {model.items.map((trip) => <ExploreItineraryCard key={trip.id} trip={trip}
              selected={model.selected?.id === trip.id} onChoose={onChoose} />)}
          </Stack>
          </TemplateSaveProvider>}
          {model.query.hasNextPage && (
            <AppButton
              intent="secondary"
              disabled={model.query.isFetchingNextPage}
              onClick={() => void model.query.fetchNextPage()}
            >
              {t("loadMore")}
            </AppButton>
          )}
        </Stack>
  );
};
export default PublishedTripPicker;
