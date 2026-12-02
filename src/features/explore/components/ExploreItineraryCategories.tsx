"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { Box, ButtonBase, ClickAwayListener, Stack, Tooltip } from "@mui/material";
import { useTranslations } from "next-intl";
import { AppCategoryChip } from "@/base/components/ui";
import { compactTouchTarget } from "@/base/theme/interactions";

const chipSx = {
  fontSize: 12, flexShrink: 0, maxWidth: "none",
  "& .MuiChip-label": { whiteSpace: "nowrap" },
  "& .MuiChip-icon": { fontSize: 16 },
};
const GAP = 4;
const MORE_WIDTH = 36;

interface ExploreItineraryCategoriesProps {
  categories: string[];
}

const ExploreItineraryCategories = ({ categories }: ExploreItineraryCategoriesProps) => {
  const t = useTranslations("explore");
  const row = useRef<HTMLDivElement>(null);
  const probes = useRef<HTMLDivElement>(null);
  const [visibleCount, setVisibleCount] = useState(0);
  const [open, setOpen] = useState(false);

  useLayoutEffect(() => {
    const container = row.current;
    const measurement = probes.current;
    if (!container || !measurement) return;
    const measure = () => {
      const available = container.getBoundingClientRect().width;
      const widths = Array.from(measurement.children, (child) => child.getBoundingClientRect().width);
      const total = widths.reduce((sum, width) => sum + width, 0) + Math.max(0, widths.length - 1) * GAP;
      let count = 0;
      if (total <= available) count = widths.length;
      else {
        let used = MORE_WIDTH;
        for (const width of widths) {
          if (used + GAP + width > available) break;
          used += GAP + width;
          count++;
        }
      }
      setVisibleCount(count);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    for (const child of measurement.children) observer.observe(child);
    measure();
    return () => observer.disconnect();
  }, [categories]);

  const hidden = categories.slice(visibleCount);
  return <ClickAwayListener onClickAway={() => setOpen(false)}>
    <Box sx={{ minWidth: 0, px: { xs: 1, md: 1.5 } }}>
      <Stack ref={row} direction="row" spacing={0.5} useFlexGap sx={{ minWidth: 0, alignItems: "center" }}>
        {categories.slice(0, visibleCount).map(category => <AppCategoryChip key={category} category={category} sx={chipSx} />)}
        {hidden.length > 0 && <Tooltip open={open} onOpen={() => setOpen(true)} onClose={() => setOpen(false)}
          disableTouchListener placement="top"
          slotProps={{ tooltip: { sx: { bgcolor: "transparent", backgroundImage: "none", boxShadow: "none", p: 0 } } }}
          title={<Stack direction="row" spacing={0.5} useFlexGap onClick={event => event.stopPropagation()}
            sx={{ flexWrap: "wrap", p: 0.5 }}>
            {hidden.map(category => <AppCategoryChip key={category} category={category} sx={{ fontSize: 11 }} />)}
          </Stack>}>
          <ButtonBase aria-label={t("moreCategories", { count: hidden.length })} aria-expanded={open}
            onClick={event => { event.stopPropagation(); setOpen(true); }}
            sx={{ ...compactTouchTarget, width: MORE_WIDTH, height: 24, flexShrink: 0, fontSize: 12, fontWeight: 700,
              borderRadius: "var(--app-radius-badge)", bgcolor: "action.hover", color: "text.secondary",
              "&:focus-visible": { outline: "2px solid", outlineColor: "primary.main", outlineOffset: -2 } }}>
            +{hidden.length}
          </ButtonBase>
        </Tooltip>}
      </Stack>
      {/* Measure natural chip widths without adding another visible line. */}
      <Box ref={probes} aria-hidden="true" inert
        sx={{ display: "flex", gap: 0.5, height: 0, overflow: "hidden", visibility: "hidden", pointerEvents: "none" }}>
        {categories.map(category => <AppCategoryChip key={category} category={category} sx={chipSx} />)}
      </Box>
    </Box>
  </ClickAwayListener>;
};

export default ExploreItineraryCategories;
