"use client";
import { Box, Typography } from "@mui/material";
import { useTranslations } from "next-intl";
import { AppLoadingState } from "@/base/components/ui";
import { useOptionalTripContext } from "@/features/trip/context/TripContext";
import { useOptionalUserContext } from "@/features/user/context/UserContext";
import { useCurrentTime } from "@/base/hooks";
import TripCover from "@/features/trip/components/overview/TripCover";
import TripCountdown from "@/features/trip/components/overview/TripCountdown";

const ExploreTripTarget = () => {
  const t = useTranslations("navigation");
  const context = useOptionalTripContext();
  const account = useOptionalUserContext();
  const now = useCurrentTime();
  const trip = context?.activeTrip;
  if (account?.isLoading || (context?.isLoading && !trip)) return <AppLoadingState local />;
  if (!trip) return <Typography variant="body2" color="text.secondary">{t("noTrip")}</Typography>;
  return <Box sx={{ minWidth: 0, flex: 1, display: "flex", flexDirection: "column", overflow: "hidden",
    borderRadius: "var(--app-radius-card)", "& > *": { flex: 1 } }}>
    <TripCover trip={trip} size="summary" notice={<TripCountdown trip={trip} now={now} />} />
  </Box>;
};
export default ExploreTripTarget;
