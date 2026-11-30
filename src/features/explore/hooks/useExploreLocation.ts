"use client";

import { useEffect, useRef, useState } from "react";
import type { MapCoordinates } from "@/base/types/maps";

type LocationError = "locationDenied" | "locationTimeout" | "locationUnavailable";

export default function useExploreLocation() {
  const [coordinates, setCoordinates] = useState<MapCoordinates | null>(null);
  const [version, setVersion] = useState(0);
  const [locating, setLocating] = useState(false);
  const [error, setError] = useState<LocationError | null>(null);
  const pending = useRef(false);
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; };
  }, []);

  const locate = () => {
    if (pending.current) return;
    setError(null);
    if (!window.isSecureContext || !navigator.geolocation) {
      setError("locationUnavailable");
      return;
    }
    pending.current = true;
    setLocating(true);
    const fail = (reason: LocationError) => {
      pending.current = false;
      if (!mounted.current) return;
      setLocating(false);
      setError(reason);
    };
    navigator.geolocation.getCurrentPosition(position => {
      const { latitude, longitude } = position.coords;
      if (!Number.isFinite(latitude) || Math.abs(latitude) > 85 ||
        !Number.isFinite(longitude) || Math.abs(longitude) > 180) {
        fail("locationUnavailable");
        return;
      }
      pending.current = false;
      if (!mounted.current) return;
      setCoordinates({ latitude, longitude });
      setVersion(value => value + 1);
      setLocating(false);
    }, failure => {
      fail(failure.code === 1 ? "locationDenied" : failure.code === 3 ? "locationTimeout" : "locationUnavailable");
    }, { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 });
  };

  return { coordinates, version, locating, error, locate, clearError: () => setError(null) };
}
