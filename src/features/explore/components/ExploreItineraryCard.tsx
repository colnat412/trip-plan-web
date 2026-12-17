"use client";
import { Box, ButtonBase, Stack, Typography } from "@mui/material";
import RouteRoundedIcon from "@mui/icons-material/RouteRounded";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import { AppStatusChip } from "@/base/components/ui";
import { useTranslations } from "next-intl";
import type { ExploreItinerary } from "../types";
import { TemplateSaveButton } from "@/features/plan-template/components/TemplateSaveControls";
import ExploreItineraryCategories from "./ExploreItineraryCategories";
import { glassSurface } from "@/base/theme/surfaces";

interface Props {
  trip: ExploreItinerary;
  selected: boolean;
  onChoose: (trip: ExploreItinerary) => void;
}
const ExploreItineraryCard = ({ trip, selected, onChoose }: Props) => {
  const t = useTranslations("explore");
  return (
    <Box component="article" onClick={(event) => {
      if (!(event.target as Element).closest("a, button")) onChoose(trip);
    }}
      sx={(theme) => {
        const palette = theme.vars?.palette ?? theme.palette;
        return { ...glassSurface(theme), display: "flex", width: { xs: "min(340px, calc(100% - 16px))", md: "min(280px, calc(100% - 32px))" }, flexShrink: 0, minWidth: 0, p: 0, overflow: "hidden", flexDirection: { xs: "row", md: "column" }, cursor: "pointer",
        textAlign: "left", justifyContent: "flex-start", alignItems: "stretch", scrollSnapAlign: "start",
        color: palette.text.primary,
        ...(selected && { backgroundImage: `linear-gradient(color-mix(in srgb, ${palette.primary.main} 7%, transparent), color-mix(in srgb, ${palette.primary.main} 7%, transparent))` }),
        border: 1, borderColor: selected ? "primary.main" : "divider", borderRadius: "var(--app-radius-card)",
        "&:hover": { backgroundImage: `linear-gradient(color-mix(in srgb, ${palette.primary.main} 3%, transparent), color-mix(in srgb, ${palette.primary.main} 3%, transparent))`, borderColor: "primary.main" },
        "&.Mui-focusVisible": { outline: "2px solid", outlineColor: "primary.main", outlineOffset: -2 } };
      }}>
      <ButtonBase onClick={() => onChoose(trip)} aria-pressed={selected}
        aria-label={`${t("viewItinerary")} · ${trip.title}`}
        sx={{ display: "flex", alignItems: "stretch", width: { xs: 80, md: "100%" }, flexShrink: 0,
          color: "inherit", minWidth: 0,
          "&.Mui-focusVisible": { outline: "2px solid", outlineColor: "primary.main", outlineOffset: -2 } }}>
      {trip.coverUrl ? <Box component="img" src={trip.coverUrl} alt="" loading="lazy"
        sx={{ width: "100%", height: { xs: "100%", md: 112 }, minHeight: { xs: 96, md: 112 }, objectFit: "cover", flexShrink: 0 }} />
        : <Box sx={{ width: "100%", minHeight: { xs: 96, md: 112 }, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center",
          bgcolor: "background.default", color: "primary.main" }}><RouteRoundedIcon /></Box>}
      </ButtonBase>
      <Stack spacing={0.5} useFlexGap sx={{ flex: 1, minWidth: 0, pb: 1, justifyContent: "flex-start" }}>
      <Stack direction="row" spacing={0.5} useFlexGap sx={{ alignItems: "flex-start", px: { xs: 1, md: 1.5 }, pt: 0.5, minWidth: 0 }}>
      <ButtonBase onClick={() => onChoose(trip)} aria-pressed={selected}
        aria-label={`${t("viewItinerary")} · ${trip.title}`}
        sx={{ flex: 1, py: 0.5, minHeight: 36, minWidth: 0, gap: 0.5, justifyContent: "flex-start", textAlign: "left", color: "inherit",
          "&.Mui-focusVisible": { outline: "2px solid", outlineColor: "primary.main", outlineOffset: -2 } }}>
        <Typography variant="body2" sx={{ flex: 1, minWidth: 0, fontWeight: 700, overflow: "hidden", display: "-webkit-box",
          WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflowWrap: "anywhere" }}>{trip.title}</Typography>
        {trip.sourceType === "ADMIN" && <AppStatusChip tone="primary" label={t("recommended")}
          sx={{ flexShrink: 0, fontSize: 9, minHeight: 20, "& .MuiChip-label": { whiteSpace: "nowrap" } }} />}
      </ButtonBase>
        <TemplateSaveButton id={trip.id} iconOnly compact showCount hideZeroCount likeCount={trip.likeCount} />
      </Stack>
      <Stack direction="row" spacing={0.5} useFlexGap sx={{ alignItems: "center", px: { xs: 1, md: 1.5 }, minWidth: 0 }}>
        <Stack direction="row" spacing={0.5} useFlexGap sx={{ flex: 1, minWidth: 0, alignItems: "center" }}>
          <AppStatusChip label={t("duration", { days: trip.durationDays, nights: Math.max(0, trip.durationDays - 1) })}
            icon={<CalendarTodayOutlinedIcon />} sx={{ flexShrink: 0, alignSelf: "center", "& .MuiChip-label": { whiteSpace: "nowrap" } }} />
          {trip.destination && <AppStatusChip label={trip.destination} title={trip.destination} icon={<PlaceOutlinedIcon />}
            sx={{ minWidth: 0, alignSelf: "center", "& .MuiChip-label": { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" } }} />}
        </Stack>
      </Stack>
      {trip.categories && trip.categories.length > 0 && <ExploreItineraryCategories categories={trip.categories} />}
      </Stack>
    </Box>
  );
};
export default ExploreItineraryCard;
