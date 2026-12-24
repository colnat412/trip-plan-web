"use client";
import { useEffect } from "react";
import Link from "next/link";
import { ButtonBase, Stack, Typography } from "@mui/material";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import { useTranslations } from "next-intl";
import { AppButton, AppEmptyState, AppLoadingState } from "@/base/components/ui";
import { CATEGORY_CONFIG, type ActivityCategory } from "@/base/constants";
import { useOptionalUserContext } from "@/features/user/context/UserContext";
import { useOptionalTripContext } from "@/features/trip/context/TripContext";
import PlaceThumbnail, { PhotoCredits, usePlacePhotos } from '@/features/trip/components/PlaceThumbnail';
import useActivityDiscovery from "@/features/plan/hooks/useActivityDiscovery";
import type { MapPlacePrediction } from "@/base/types/maps";

interface Props {
  active: boolean;
  onSuggestionsChange: (value: { places: MapPlacePrediction[]; category: ActivityCategory }) => void;
  onChoose: (place: MapPlacePrediction, category: ActivityCategory) => void;
}

const ExplorePlaceSuggestions = ({ active, onChoose, onSuggestionsChange }: Props) => {
  const t = useTranslations("explore");
  const account = useOptionalUserContext();
  const trip = useOptionalTripContext()?.activeTrip;
  const destination = trip?.destination ?? "";
  const category: ActivityCategory = "SIGHTSEEING";
  const result = useActivityDiscovery(destination, category, "", !account?.user || !active);
  const photos = usePlacePhotos(active ? result.options.map(place => place.mainText) : [], destination);
  const suggestionsKey = JSON.stringify({ places: active ? result.options : [], category });
  useEffect(() => {
    onSuggestionsChange(JSON.parse(suggestionsKey));
  }, [suggestionsKey, onSuggestionsChange]);
  return (
    <Stack spacing={1} useFlexGap sx={{ minWidth: 0 }}>
      {destination.trim().length < 2 ? <AppEmptyState compact title={t("tripDestinationRequired")} />
        : account?.isLoading ? <AppLoadingState local />
        : !account?.user ? <AppButton component={Link} href="/login?returnTo=%2Fexplore">{t("mapSearchLogin")}</AppButton>
        : result.loading ? <AppLoadingState local />
        : result.error ? <Stack spacing={1} useFlexGap><Typography role="status">{t("mapSearchFailed")}</Typography>
          <AppButton intent="secondary" onClick={() => void result.refetch()}>{t("retry")}</AppButton></Stack>
        : !result.options.length ? <AppEmptyState compact title={t("noMapResults")} />
        : <Stack direction="row" spacing={1} useFlexGap role="region" aria-label={t("discoverPlaces")} tabIndex={0}
          sx={{ overflowX: "auto", minWidth: 0, pb: 0.5, scrollSnapType: "x proximity", overscrollBehaviorX: "contain",
            "&:focus-visible": { outline: "2px solid", outlineColor: "primary.main", outlineOffset: -2 } }}>
        {result.options.map((place) => (
          <ButtonBase key={`${place.source}:${place.placeId}`} onClick={() => onChoose(place, category)}
            sx={{ p: 1, gap: 0.75, minHeight: 152, textAlign: "left", flexDirection: "column", alignItems: "stretch", justifyContent: "flex-start", border: 1,
              width: { xs: "min(168px, calc(100% - 24px))", md: "min(224px, calc(100% - 24px))" }, minWidth: 0, flexShrink: 0, scrollSnapAlign: "start",
              borderColor: "divider", borderRadius: "var(--app-radius-card)",
              "&:hover": { bgcolor: "action.hover" },
              "&.Mui-focusVisible": { outline: "2px solid", outlineColor: "primary.main", outlineOffset: 2 } }}>
            <PlaceThumbnail src={photos.find(photo => photo.title === place.mainText)?.src} size="wide">
              {CATEGORY_CONFIG[category].icon ?? <PlaceOutlinedIcon />}
            </PlaceThumbnail>
            <Stack spacing={0.5} useFlexGap sx={{ minWidth: 0, flex: 1, overflowWrap: "anywhere" }}>
              <Typography variant="body2" sx={{ fontWeight: 700, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>{place.mainText || place.description}</Typography>
              <Typography variant="caption" color="text.secondary" title={place.secondaryText || place.description}
                sx={{ overflow: "hidden", display: "-webkit-box", WebkitLineClamp: { xs: 1, md: 2 }, WebkitBoxOrient: "vertical" }}>{place.secondaryText || place.description}</Typography>
            </Stack>
          </ButtonBase>
        ))}</Stack>}
      <PhotoCredits photos={photos} />
    </Stack>
  );
};
export default ExplorePlaceSuggestions;
