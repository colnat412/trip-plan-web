"use client";
import { useEffect, useRef } from "react";
import { Box, Stack } from "@mui/material";
import { useTranslations } from "next-intl";
import { AppSegmentedControl } from "@/base/components/ui";
import type { MapPlacePrediction } from "@/base/types/maps";
import type { ActivityCategory } from "@/base/constants";
import type useExplorePlaces from "../hooks/useExplorePlaces";
import type { ExploreItinerary } from "../types";
import PublishedTripPicker from "./PublishedTripPicker";
import ExplorePlaceSuggestions from "./ExplorePlaceSuggestions";
import ExploreTripTarget from "./ExploreTripTarget";
import { glassSurface } from "@/base/theme/surfaces";

interface Props {
  visible: boolean;
  tab: "itineraries" | "places";
  onTabChange: (tab: "itineraries" | "places") => void;
  model: ReturnType<typeof useExplorePlaces>;
  onChooseTrip: (trip: ExploreItinerary) => void;
  onChoosePlace: (place: MapPlacePrediction, category: ActivityCategory) => void;
  onSuggestionsChange: (value: { places: MapPlacePrediction[]; category: ActivityCategory }) => void;
  onPanelInsetChange: (inset: number) => void;
  onLocate: () => void;
  locating: boolean;
}
const ExploreBrowseSheet = ({ visible, tab, onTabChange, model, onChooseTrip, onChoosePlace, onSuggestionsChange, onPanelInsetChange, onLocate, locating }: Props) => {
  const t = useTranslations("explore");
  const panel = useRef<HTMLElement>(null);
  useEffect(() => {
    const node = panel.current;
    if (!node || !visible) return;
    const report = () => onPanelInsetChange(Math.max(0, window.innerHeight - node.getBoundingClientRect().top));
    const observer = new ResizeObserver(report);
    observer.observe(node);
    window.addEventListener("resize", report);
    report();
    return () => { observer.disconnect(); window.removeEventListener("resize", report); onPanelInsetChange(0); };
  }, [onPanelInsetChange, visible]);
  return (
    <Stack component="section" ref={panel} aria-label={t("discover")} hidden={!visible} inert={!visible}
      spacing={1} useFlexGap
      sx={{ display: visible ? "flex" : "none", pointerEvents: "none", minHeight: 0,
        height: "auto" }}>
      <Stack sx={(theme) => ({
        ...(tab === "places" && glassSurface(theme, 'panel')),
        minHeight: 0, minWidth: 0, overflow: "hidden", flex: "1 1 auto", pointerEvents: "auto",
        flexDirection: { xs: "column", md: tab === "places" ? "row" : "column" },
        color: "text.primary",
        borderRadius: tab === "places" ? "var(--app-radius-panel)" : 0 })}>
      <Box sx={{ display: tab === "places" ? "flex" : "none", px: 1.5, py: { xs: 1, md: 1.5 }, flexShrink: 0,
        width: { md: 280 }, minWidth: 0,
        borderRight: { xs: 0, md: 1 }, borderColor: "divider" }}>
        <ExploreTripTarget />
      </Box>
      <Box sx={{ flex: "1 1 auto", minWidth: 0,
        p: tab === "places" ? 1.5 : 0, pt: tab === "places" ? { xs: 0.5, md: 1.5 } : 0, overflowY: "auto", minHeight: 0, overscrollBehavior: "contain" }}>
        <Box hidden={tab !== "itineraries"} sx={{ display: tab === "itineraries" ? "block" : "none" }}>
          <PublishedTripPicker model={model} onChoose={onChooseTrip} onLocate={onLocate} locating={locating} />
        </Box>
        <Stack hidden={tab !== "places"} spacing={1} useFlexGap sx={{ display: tab === "places" ? "flex" : "none", minWidth: 0 }}>
            <ExplorePlaceSuggestions active={visible && tab === "places"} onChoose={onChoosePlace}
              onSuggestionsChange={onSuggestionsChange} />
        </Stack>
      </Box>
      </Stack>
      <Box sx={{ display: { xs: "block", md: "none" }, alignSelf: "center", width: "min(100%, 320px)", flexShrink: 0, pointerEvents: "auto" }}>
        <AppSegmentedControl value={tab} label={t("discover")}
          options={[{ value: "itineraries", label: t("itineraries") }, { value: "places", label: t("places") }]}
          onChange={onTabChange}
          />
      </Box>
    </Stack>
  );
};
export default ExploreBrowseSheet;
