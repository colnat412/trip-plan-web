"use client";
import { IconButton, InputAdornment, Stack, Tooltip, Typography } from "@mui/material";
import MapOutlinedIcon from "@mui/icons-material/MapOutlined";
import RestartAltRoundedIcon from "@mui/icons-material/RestartAltRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import RestaurantRoundedIcon from "@mui/icons-material/RestaurantRounded";
import HotelRoundedIcon from "@mui/icons-material/HotelRounded";
import ExploreOutlinedIcon from "@mui/icons-material/ExploreOutlined";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import AppsRoundedIcon from "@mui/icons-material/AppsRounded";
import { useTranslations } from "next-intl";
import { AppButton, AppFilterChip, AppLoadingIndicator, AppTextField } from "@/base/components/ui";
import { PLACE_CATEGORIES, type ExploreItinerary } from "../types";
import type useExplorePlaces from "../hooks/useExplorePlaces";
import ExploreItineraryCard from "./ExploreItineraryCard";
import { TemplateSaveProvider } from "@/features/plan-template/components/TemplateSaveControls";
interface PublishedTripPickerProps {
  model: ReturnType<typeof useExplorePlaces>;
  onChoose: (trip: ExploreItinerary) => void;
}
const PublishedTripPicker = ({ model, onChoose }: PublishedTripPickerProps) => {
  const t = useTranslations("explore");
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
              }} sx={{ flex: 1, minWidth: 0 }} />
              <Tooltip title={t("searchArea")}>
                <span><IconButton aria-label={t("searchArea")} disabled={!model.areaChanged} onClick={model.searchArea}
                  sx={{ width: 44, height: 44, bgcolor: "background.paper", border: 1, borderColor: "divider", borderRadius: "var(--app-radius-control)",
                    "&:hover, &.Mui-disabled": { bgcolor: "background.paper" } }}><MapOutlinedIcon /></IconButton></span>
              </Tooltip>
              {model.area && <Tooltip title={t("allAreas")}>
                <IconButton aria-label={t("allAreas")} onClick={model.resetArea}
                  sx={{ width: 44, height: 44, bgcolor: "background.paper", border: 1, borderColor: "divider", borderRadius: "var(--app-radius-control)",
                    "&:hover": { bgcolor: "background.paper" } }}><RestartAltRoundedIcon /></IconButton>
              </Tooltip>}
            </Stack>
          <Stack
            direction="row"
            spacing={1}
            useFlexGap
            role="group" aria-label={t("filters")}
            sx={{ overflowX: "auto", minWidth: 0, py: 0.5, overscrollBehaviorX: "contain" }}
          >
            <AppFilterChip
              compact={false}
              label={t("all")}
              icon={<AppsRoundedIcon />}
              selected={!model.category}
              onClick={() => model.changeCategory("")}
            />
            {PLACE_CATEGORIES.map((category) => (
              <AppFilterChip
                compact={false}
                key={category}
                label={t(`categories.${category}`)}
                icon={
                  category === "FOOD" ? (
                    <RestaurantRoundedIcon />
                  ) : category === "STAY" ? (
                    <HotelRoundedIcon />
                  ) : category === "SIGHT" ? (
                    <ExploreOutlinedIcon />
                  ) : (
                    <PlaceOutlinedIcon />
                  )
                }
                selected={model.category === category}
                onClick={() => model.changeCategory(category)}
              />
            ))}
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
            sx={{ overflowX: "auto", minWidth: 0, pb: 0.5, scrollSnapType: "x proximity",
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
