"use client";
import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { useDebouncedValue, useInfiniteQueryGet } from "@/base/hooks";
import type { ExploreItinerary, PlacePin } from "../types";

export default function useExplorePlaces() {
  const t = useTranslations("explore");
  const [search, setSearch] = useState("");
  const settled = useDebouncedValue(search);
  const [category, setCategory] = useState("");
  const [selected, setSelected] = useState<ExploreItinerary | null>(null);
  const params = { q: settled, category };
  const query = useInfiniteQueryGet<ExploreItinerary>({
    queryKey: ["template-map", params],
    endPoint: "/public/plan-templates/map",
    pageSize: 8,
    params,
    enabled: settled === search,
    getItemKey: (place) => place.id,
  });
  const items = useMemo(
    () => (settled === search ? query.items : []),
    [settled, search, query.items],
  );
  const pins = useMemo<PlacePin[]>(
    () =>
      items.flatMap((place) =>
        place.latitude !== null && place.longitude !== null
          ? [
              {
                id: place.id,
                title: place.title,
                detail: t("duration", { days: place.durationDays, nights: Math.max(0, place.durationDays - 1) }),
                latitude: place.latitude,
                longitude: place.longitude,
              },
            ]
          : [],
      ),
    [items, t],
  );
  const selectedId = selected?.id ?? null;
  const selectedPin =
    selected?.latitude != null && selected.longitude != null
      ? {
          id: selected.id,
          title: selected.title,
          latitude: selected.latitude,
          longitude: selected.longitude,
        }
      : null;
  const setSelectedId = (id: string | null) => {
    if (id === null) setSelected(null);
    else {
      const choice = items.find((item) => item.id === id);
      if (choice) setSelected(choice);
    }
  };
  return {
    search,
    category,
    query,
    items,
    pins,
    selected,
    selectedPin,
    selectedId,
    setSelectedId,
    loading: settled !== search || query.isLoading,
    missingCoordinates: items.some(
      (place) => place.latitude === null || place.longitude === null,
    ),
    changeSearch: (value: string) => {
      setSearch(value);
    },
    changeCategory: (value: string) => {
      setCategory(value);
    },
  };
}
