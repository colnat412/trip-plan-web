"use client";
import { useEffect, useRef, useState } from "react";
import { Box, Stack, Typography, useMediaQuery, useTheme } from "@mui/material";
import { useTranslations } from "next-intl";
import type { Map as MapInstance, GeoJSONSource, Marker, ExpressionSpecification } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import type { MapCoordinates } from "@/base/types/maps";
import { venuesAt, vectorStyleUrl, type Venue } from '@/base/utils/map-venues';
import '@vietmap/vietmap-gl-js/dist/vietmap-gl.css';
import { getVietmapStyle } from "@/base/utils/maps";
import AppButton from "./AppButton";
import { createJourneyPin, getJourneyPinImage, createBadgePin, getBadgePinImage, getLabelPillImage, createCurrentLocationDot } from "@/base/utils/place-map-markers";

export interface PlaceMapPin extends MapCoordinates {
  id: string;
  title: string;
  order?: number;
  /** Second label line, shown under the title once labels appear. */
  detail?: string;
}
export interface PlaceMapBounds {
  west: number;
  south: number;
  east: number;
  north: number;
}
export interface AppPlaceMapProps {
  pins: PlaceMapPin[];
  initialCenter?: MapCoordinates | null;
  fitVersion?: number;
  focusVersion?: number;
  bottomInset?: number;
  selected?: PlaceMapPin | null;
  onSelect?: (id: string) => void;
  onBoundsChange?: (bounds: PlaceMapBounds) => void;
  onVenue?: (venue: Venue) => void;
  onPick?: (coordinates: MapCoordinates) => void;
  picked?: MapCoordinates | null;
  currentLocation?: MapCoordinates | null;
  locationVersion?: number;
  /** Show pin titles from this zoom level; the selected pin is always labelled. Omit to keep pins icon-only. */
  labelMinZoom?: number;
  /** "drop" keeps the classic teardrop pin; "badge" draws round pins that grow and fill when selected. */
  pinVariant?: 'drop' | 'badge';
}
// A dedicated clustered layer avoids itinerary numbering/route lines and keeps existing consumers intact.
export default function AppPlaceMap(props: AppPlaceMapProps) {
  const [fallback, setFallback] = useState(false);
  const vector = !!props.onVenue && !fallback;
  return <PlaceMapRenderer key={vector ? 'vector' : 'raster'} {...props} vector={vector}
    onFallback={() => setFallback(true)} />;
}

// VIETMAP GL implements the MapLibre map, marker, source and popup APIs used below.
// Keep all four objects on the same renderer, including after a raster fallback.
type Renderer = Pick<typeof import('maplibre-gl'), 'Map' | 'Marker' | 'Popup' | 'AttributionControl'>
  & Partial<Pick<typeof import('maplibre-gl'), 'setWorkerUrl'>>;
async function loadRenderer(vector: boolean): Promise<Renderer> {
  if (!vector) return import('maplibre-gl');
  const sdk = await import('@vietmap/vietmap-gl-js/dist/vietmap-gl.js');
  return sdk as unknown as Renderer;
}

function PlaceMapRenderer({
  vector, onVenue, onFallback,
  pins,
  initialCenter,
  fitVersion = 0,
  focusVersion,
  bottomInset = 0,
  selected,
  onSelect,
  onBoundsChange,
  onPick,
  picked,
  currentLocation,
  locationVersion = 0,
  labelMinZoom,
  pinVariant = 'drop',
}: AppPlaceMapProps & { vector: boolean; onFallback: () => void }) {
  const t = useTranslations("interactiveMap");
  const theme = useTheme();
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const container = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapInstance | null>(null);
  const callbacks = useRef({ onSelect, onBoundsChange, onPick, onVenue, onFallback });
  const focusState = useRef<{
    token: string | number | null;
    inset: number;
    time: number;
  }>({ token: focusVersion ?? null, inset: 0, time: 0 });
  const markerRef = useRef<Marker | null>(null);
  const locationMarkerRef = useRef<Marker | null>(null);
  const locationInset = useRef(bottomInset);
  const popupRef = useRef<import("maplibre-gl").Popup | null>(null);
  const [ready, setReady] = useState(0);
  const [failed, setFailed] = useState(false);
  const color = theme.palette.primary.main;
  const pinImage = pinVariant === 'badge' ? getBadgePinImage : getJourneyPinImage;
  const centered = useRef(false);
  useEffect(() => {
    if (!ready || !initialCenter || centered.current || !mapRef.current) return;
    centered.current = true;
    mapRef.current.jumpTo({ center: [initialCenter.longitude, initialCenter.latitude], zoom: 13 });
  }, [ready, initialCenter]);
  const selectedOrder = selected ? pins.find(pin => pin.id === selected.id)?.order : undefined;
  useEffect(() => {
    callbacks.current = { onSelect, onBoundsChange, onPick, onVenue, onFallback };
    locationInset.current = bottomInset;
  });
  useEffect(() => {
    if (failed) return;
    let active = true;
    let map: MapInstance | undefined;
    let observer: ResizeObserver | undefined;
    let loaded = false;
    const fail = () => {
      if (!active) return;
      if (vector) callbacks.current.onFallback();
      else setFailed(true);
    };
    const timer = setTimeout(() => {
      if (!loaded) fail();
    }, 10000);
    const start = async () => {
      try {
        const style = vector ? vectorStyleUrl() : getVietmapStyle();
        if (!style) {
          fail();
          return;
        }
        const library = await loadRenderer(vector);
        if (!active || !container.current) return;
        if (!vector) library.setWorkerUrl?.(
          `${window.location.origin}/maplibre/maplibre-gl-worker.mjs`,
        );
        map = new library.Map({
          container: container.current,
          style,
          center: [106, 16],
          zoom: 4.5,
          attributionControl: false,
        });
        mapRef.current = map;
        map.addControl(
          new library.AttributionControl({ compact: true }),
          "bottom-right",
        );
        const reportBounds = () => {
          if (!map) return;
          const bounds = map.getBounds();
          // Wrapping longitudes keeps requests valid after panning across the dateline.
          const wrap = (n: number) => ((((n + 180) % 360) + 360) % 360) - 180;
          const entireWorld = bounds.getEast() - bounds.getWest() >= 360;
          callbacks.current.onBoundsChange?.({
            west: entireWorld ? -180 : wrap(bounds.getWest()),
            east: entireWorld ? 180 : wrap(bounds.getEast()),
            south: Math.max(-90, bounds.getSouth()),
            north: Math.min(90, bounds.getNorth()),
          });
        };
        map.on("load", () => {
          if (!active || !map) return;
          if (vector && !map.getStyle().layers.some(layer => 'source-layer' in layer && layer['source-layer'] === 'poi')) {
            fail();
            return;
          }
          loaded = true;
          clearTimeout(timer);
          map.addSource("places", {
            type: "geojson",
            data: { type: "FeatureCollection", features: [] },
            cluster: true,
            clusterRadius: 46,
            clusterMaxZoom: 15,
          });
          map.addLayer({
            id: "clusters",
            type: "circle",
            source: "places",
            filter: ["has", "point_count"],
            paint: {
              "circle-color": color,
              "circle-radius": 22,
              "circle-stroke-color": "#ffffff",
              "circle-stroke-width": 2,
            },
          });
          map.addLayer({
            id: "cluster-count",
            type: "symbol",
            source: "places",
            filter: ["has", "point_count"],
            layout: {
              "text-field": ["get", "point_count_abbreviated"],
              "text-size": 13,
              "text-font": vector ? ["Noto Sans Regular"] : ["sans-serif"],
            },
            paint: { "text-color": "#ffffff" },
          });
          map.addImage('journey-pin', pinImage(color), { pixelRatio: 2 });
          map.addLayer({
            id: "place-pins",
            type: "symbol",
            source: "places",
            filter: ["!", ["has", "point_count"]],
            layout: {
              "icon-image": ["get", "pinImage"],
              "icon-anchor": "bottom",
              "icon-allow-overlap": true,
              "icon-ignore-placement": true,
            },
          });
          // Transparent hit layer provides a 44px target around each visible pin.
          map.addLayer({
            id: "place-hit",
            type: "circle",
            source: "places",
            filter: ["!", ["has", "point_count"]],
            paint: { "circle-radius": 22, "circle-opacity": 0, "circle-translate": [0, -24], "circle-translate-anchor": "viewport" },
          });
          if (labelMinZoom != null) {
            // One horizontal pill per pin: it starts under the pin's disc and holds "title · detail".
            // Drawn below the pins so the disc reads as the pill's leading icon; colliding pills are dropped.
            const pill = getLabelPillImage('#ffffff', theme.palette.divider);
            map.addImage('label-pill', pill.image, pill.options);
            const selectedPill = getLabelPillImage(color);
            map.addImage('label-pill-selected', selectedPill.image, selectedPill.options);
            map.addLayer({
              id: "place-labels",
              type: "symbol",
              source: "places",
              filter: ["!", ["has", "point_count"]],
              layout: {
                "text-field": "",
                "text-font": vector ? ["Noto Sans Regular"] : ["sans-serif"],
                "text-size": 12,
                "text-anchor": "left",
                "text-justify": "left",
                "text-max-width": 40,
                "icon-image": "",
                "icon-text-fit": "both",
                // top, right, bottom, left (px): the left side reaches back under the pin's disc.
                "icon-text-fit-padding": [7, 12, 7, 26],
              },
              paint: { "text-color": theme.palette.text.primary },
            }, "place-pins");
          }
          setReady((value) => value + 1);
          reportBounds();
        });
        map.on("moveend", reportBounds);
        const showChoices = (
          choices: PlaceMapPin[],
          center: [number, number],
          choose?: (choice: PlaceMapPin) => void,
        ) => {
          if (!map || !active) return;
          const group = document.createElement("div");
          group.setAttribute("role", "group");
          group.setAttribute("aria-label", t("mapLabel"));
          for (const choice of choices) {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "place-map-choice";
            button.textContent = choice.title;
            button.addEventListener("click", () => {
              if (choose) choose(choice);
              else callbacks.current.onSelect?.(choice.id);
              popupRef.current?.remove();
            });
            group.appendChild(button);
          }
          popupRef.current?.remove();
          popupRef.current = new library.Popup({
            maxWidth: "280px",
            closeButton: true,
          })
            .setLngLat(center)
            .setDOMContent(group)
            .addTo(map);
        };
        map.on("click", async (event) => {
          if (!map || !loaded) return;
          const features = map.queryRenderedFeatures(event.point, {
            layers: ["clusters", "place-hit"],
          });
          const feature = features[0];
          if (!feature) {
            if (vector && callbacks.current.onVenue) {
              const venues = venuesAt(map.queryRenderedFeatures(event.point));
              if (venues.length === 1) return callbacks.current.onVenue(venues[0]);
              if (venues.length > 1) {
                showChoices(venues.map((v, i) => ({ ...v, title: v.name, id: String(i) })),
                  [event.lngLat.lng, event.lngLat.lat], choice => callbacks.current.onVenue?.(venues[Number(choice.id)]));
                return;
              }
            }
            callbacks.current.onPick?.({
              latitude: event.lngLat.lat,
              longitude: event.lngLat.wrap().lng,
            });
            return;
          }
          if (
            feature.properties.cluster_id != null &&
            feature.geometry.type === "Point"
          ) {
            try {
              const zoom = await (
                map.getSource("places") as GeoJSONSource
              ).getClusterExpansionZoom(Number(feature.properties.cluster_id));
              if (zoom > 15) {
                const leaves = await (
                  map.getSource("places") as GeoJSONSource
                ).getClusterLeaves(
                  Number(feature.properties.cluster_id),
                  Number(feature.properties.point_count),
                  0,
                );
                const choices: PlaceMapPin[] = leaves.flatMap((leaf) =>
                  leaf.geometry.type === "Point"
                    ? [
                        {
                          id: String(leaf.properties?.id),
                          title: String(leaf.properties?.title ?? ""),
                          longitude: leaf.geometry.coordinates[0],
                          latitude: leaf.geometry.coordinates[1],
                        },
                      ]
                    : [],
                );
                showChoices(
                  choices,
                  feature.geometry.coordinates as [number, number],
                );
                return;
              }
              if (active)
                map.easeTo({
                  center: feature.geometry.coordinates as [number, number],
                  zoom,
                  duration: window.matchMedia(
                    "(prefers-reduced-motion: reduce)",
                  ).matches
                    ? 0
                    : 200,
                });
            } catch {
              /* Source can disappear when the map unmounts. */
            }
          } else if (features.length > 1 && feature.geometry.type === "Point") {
            showChoices(
              features.flatMap((item) =>
                item.geometry.type === "Point" && item.properties.id != null
                  ? [
                      {
                        id: String(item.properties.id),
                        title: String(item.properties.title ?? ""),
                        longitude: item.geometry.coordinates[0],
                        latitude: item.geometry.coordinates[1],
                      },
                    ]
                  : [],
              ),
              feature.geometry.coordinates as [number, number],
            );
          } else callbacks.current.onSelect?.(String(feature.properties.id));
        });
        map.on("error", (event) => {
          const status = (event.error as { status?: number })?.status;
          if ((!vector && !loaded) || status === 401 || status === 403) fail();
        });
        observer = new ResizeObserver(() => map?.resize());
        observer.observe(container.current);
      } catch {
        fail();
      }
    };
    void start();
    return () => {
      active = false;
      clearTimeout(timer);
      observer?.disconnect();
      markerRef.current?.remove();
      locationMarkerRef.current?.remove();
      locationMarkerRef.current = null;
      popupRef.current?.remove();
      markerRef.current = null;
      mapRef.current = null;
      map?.remove();
    };
    // Map lifetime is independent of selections and data changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [failed]);
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !ready || failed) return;
    popupRef.current?.remove();
    map.updateImage('journey-pin', pinImage(color));
    const numberedPins = new Set(pins.map(pin => pin.order));
    for (const order of numberedPins) {
      if (order == null || !Number.isInteger(order) || order <= 0) continue;
      const imageId = `journey-pin-${order}`;
      const image = pinImage(color, order);
      if (map.hasImage(imageId)) map.updateImage(imageId, image);
      else map.addImage(imageId, image, { pixelRatio: 2 });
    }
    (map.getSource("places") as GeoJSONSource | undefined)?.setData({
      type: "FeatureCollection",
      features: pins.map((pin) => ({
        type: "Feature",
        properties: { id: pin.id, title: pin.title, detail: pin.detail ?? '',
          pinImage: pin.order != null && Number.isInteger(pin.order) && pin.order > 0 ? `journey-pin-${pin.order}` : 'journey-pin' },
        geometry: { type: "Point", coordinates: [pin.longitude, pin.latitude] },
      })),
    });
    if (map.getLayer("place-pins"))
      map.setFilter("place-pins", ["all", ["!", ["has", "point_count"]], ["!=", ["get", "id"], !picked ? selected?.id ?? '' : '']]);
    if (map.getLayer("clusters"))
      map.setPaintProperty("clusters", "circle-color", color);
    if (map.getLayer("place-labels") && labelMinZoom != null) {
      const isSelected: ExpressionSpecification = ["==", ["get", "id"], !picked ? selected?.id ?? '' : ''];
      const line = (detailColor: string): ExpressionSpecification => ["case", ["==", ["get", "detail"], ""], ["get", "title"],
        ["format", ["get", "title"], {}, " · " , { "text-color": detailColor }, ["get", "detail"], { "text-color": detailColor }]];
      const label: ExpressionSpecification = ["case", isSelected,
        line("rgba(255, 255, 255, 0.8)"), line(theme.palette.text.secondary)];
      // MapLibre only accepts ["zoom"] as the input of a top-level step, so the selected-pin case goes inside it.
      map.setLayoutProperty("place-labels", "text-field", ["step", ["zoom"],
        ["case", isSelected, label, ""],
        labelMinZoom, label,
      ]);
      map.setLayoutProperty("place-labels", "icon-image", ["step", ["zoom"],
        ["case", isSelected, "label-pill-selected", ""],
        labelMinZoom, ["case", isSelected, "label-pill-selected", "label-pill"],
      ]);
      map.setPaintProperty("place-labels", "text-color",
        ["case", isSelected, "#ffffff", theme.palette.text.primary]);
      const selectedPill = getLabelPillImage(color);
      map.updateImage('label-pill-selected', selectedPill.image);
      // Offsets are in ems of the 12px text, measured from the pin tip to the disc's right edge and vertical centre.
      map.setLayoutProperty("place-labels", "text-offset", pinVariant === 'badge'
        ? ["case", isSelected, ["literal", [2.2, -3]], ["literal", [1.9, -2.5]]]
        : ["case", isSelected, ["literal", [2.2, -3]], ["literal", [1.8, -2.6]]]);
    }
  }, [pins, ready, color, failed, selected?.id, picked, labelMinZoom, theme.palette.text.secondary, theme.palette.text.primary, pinImage, pinVariant]);
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !ready || failed || !fitVersion || !pins.length) return;
    const longitudes = pins.map((pin) => pin.longitude),
      latitudes = pins.map((pin) => pin.latitude);
    map.fitBounds(
      [
        [Math.min(...longitudes), Math.min(...latitudes)],
        [Math.max(...longitudes), Math.max(...latitudes)],
      ],
      {
        padding: {
          top: Math.min(88, map.getCanvas().clientHeight / 4),
          bottom: Math.min(180, map.getCanvas().clientHeight / 3),
          left: 40,
          right: 40,
        },
        maxZoom: 12,
        duration: reducedMotion ? 0 : 200,
      },
    );
  }, [fitVersion, pins, ready, failed, reducedMotion]);
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !ready || failed) return;
    let active = true;
    const point = picked ?? selected;
    markerRef.current?.remove();
    markerRef.current = null;
    if (point) {
      void loadRenderer(vector).then((library) => {
        if (!active) return;
        // A manually picked spot keeps the teardrop; a selected badge pin grows and fills with the primary colour.
        const badge = pinVariant === 'badge' && !picked;
        const element = badge
          ? createBadgePin(color, selectedOrder, true)
          : createJourneyPin(color, picked ? undefined : selectedOrder);
        element.style.width = badge ? '53px' : '48px';
        element.style.height = badge ? '60px' : '58px';
        element.style.pointerEvents = 'none';
        if (!badge) element.style.filter = 'drop-shadow(0 3px 5px #00000040)';
        element.setAttribute('role', 'img');
        element.setAttribute('aria-label', selected?.title ?? t('mapLabel'));
        markerRef.current = new library.Marker({ element, anchor: 'bottom' })
          .setLngLat([point.longitude, point.latitude])
          .addTo(map);
        const now = Date.now();
        const token = focusVersion ?? `${point.latitude}:${point.longitude}`;
        const previous = focusState.current;
        const newFocus = token !== previous.token;
        const adjustNewSelection =
          bottomInset > previous.inset && now - previous.time < 900;
        if (selected && !picked && (newFocus || adjustNewSelection)) {
          map.easeTo({
            center: [point.longitude, point.latitude],
            zoom: Math.max(map.getZoom(), 13),
            duration: reducedMotion ? 0 : 200,
            offset: [
              0,
              -Math.min(
                bottomInset,
                Math.max(0, map.getCanvas().clientHeight - 160),
              ) / 2,
            ],
          });
        }
        focusState.current = {
          token,
          inset: bottomInset,
          time: newFocus ? now : previous.time,
        };
      });
    }
    return () => {
      active = false;
    };
  }, [
    vector,
    picked,
    selected,
    ready,
    failed,
    color,
    reducedMotion,
    bottomInset,
    focusVersion,
    selectedOrder,
    pinVariant,
    t,
  ]);
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !ready || failed || !currentLocation || !locationVersion) return;
    let active = true;
    void loadRenderer(vector).then(library => {
      if (!active) return;
      locationMarkerRef.current?.remove();
      locationMarkerRef.current = new library.Marker({ element: createCurrentLocationDot(theme.palette.info.main, t('currentLocation')), anchor: 'center' })
        .setLngLat([currentLocation.longitude, currentLocation.latitude]).addTo(map);
      const marker = locationMarkerRef.current.getElement();
      marker.setAttribute("role", "img");
      marker.setAttribute("aria-label", t("currentLocation"));
      popupRef.current?.remove();
      map.easeTo({
        center: [currentLocation.longitude, currentLocation.latitude], zoom: 14,
        duration: reducedMotion ? 0 : 300,
        offset: [0, -Math.min(locationInset.current, Math.max(0, map.getCanvas().clientHeight - 160)) / 2],
      });
    });
    return () => { active = false; };
  }, [vector, currentLocation, locationVersion, ready, failed, reducedMotion, theme.palette.info.main, t]);
  if (failed)
    return (
      <Stack
        role="status"
        sx={{
          flex: 1,
          p: 2,
          alignItems: "center",
          justifyContent: "center",
          gap: 2,
        }}
      >
        <Typography>{t("unavailable")}</Typography>
        <AppButton intent="secondary" onClick={() => setFailed(false)}>
          {t("retry")}
        </AppButton>
      </Stack>
    );
  return (
    <Box
      ref={container}
      role="region"
      aria-label={t("mapLabel")}
      sx={{
        flex: 1,
        width: "100%",
        height: "100%",
        minHeight: 0,
        colorScheme: "light",
        "& .maplibregl-popup-content, & .vietmapgl-popup-content": {
          bgcolor: "background.paper",
          color: "text.primary",
          borderRadius: "var(--app-radius-card)",
          p: 1,
          pt: 5.5,
          boxShadow: 3,
        },
        "& .maplibregl-popup-close-button, & .vietmapgl-popup-close-button": {
          width: 44,
          height: 44,
          color: "text.primary",
        },
        "& .place-map-choice": {
          display: "block",
          width: "100%",
          minHeight: 44,
          border: 0,
          p: 1.5,
          textAlign: "left",
          fontFamily: "inherit",
          fontSize: 14,
          color: "inherit",
          bgcolor: "transparent",
          borderRadius: "var(--app-radius-control)",
          cursor: "pointer",
          overflowWrap: "anywhere",
          "&:hover": { bgcolor: "action.hover" },
          "&:focus-visible": {
            outline: "2px solid",
            outlineColor: "primary.main",
          },
        },
      }}
    />
  );
}
