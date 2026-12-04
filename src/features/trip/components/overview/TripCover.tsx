"use client";
import type { ReactNode } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { tonalSurface } from "@/base/theme/surfaces";
import type { Trip } from "../../types";
import { getTripCoverUrl } from "../../utils/trip-cover";

interface Props {
  trip: Trip;
  size?: "full" | "compact" | "summary";
  notice?: ReactNode;
  actions?: ReactNode;
}
const TripCover = ({ trip, size = "full", notice, actions }: Props) => {
  const compact = size === "compact";
  const summary = size === "summary";
  const coverUrl = getTripCoverUrl(trip);
  return <Box sx={(theme) => ({
    display: "flex", flexDirection: "column", justifyContent: "space-between",
    minHeight: summary ? 80 : compact ? { xs: 140, md: 160 } : { xs: 240, md: 280 },
    gap: summary ? 0.5 : compact ? 1.5 : 3,
    p: summary ? 1.5 : compact ? { xs: 2, sm: 2.5 } : { xs: 2.5, sm: 4, md: 5 },
    ...tonalSurface(theme, 22), color: theme.palette.common.white,
    backgroundColor: theme.palette.primary.dark,
    backgroundImage: `linear-gradient(${alpha(theme.palette.common.black, 0.64)}, ${alpha(theme.palette.common.black, 0.64)}), url(${JSON.stringify(coverUrl)})`,
    backgroundSize: "cover", backgroundPosition: "center",
  })}>
    {actions && <Stack direction="row" useFlexGap spacing={1}
      sx={{ alignItems: "center", flexWrap: "wrap", justifyContent: "flex-end" }}>{actions}</Stack>}
    <Stack spacing={summary ? 0.5 : compact ? 1 : 2}>
      {notice}
      <Typography component={summary ? "h2" : "h1"} sx={{
        fontFamily: "var(--font-display)",
        fontSize: summary ? 20 : compact ? { xs: "20px", sm: "22px", lg: "24px" } : { xs: "24px", sm: "28px", lg: "32px" },
        fontWeight: 700, lineHeight: 1.12, color: "inherit", overflowWrap: "anywhere", maxWidth: 960,
      }}>{trip.name}</Typography>
    </Stack>
  </Box>;
};
export default TripCover;
