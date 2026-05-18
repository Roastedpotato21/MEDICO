import { useCallback, useEffect, useState } from "react";

import type { Coordinates } from "@/lib/emergency-store";

const LOCATION_CACHE_KEY = "medico:last-known-location";
const LOCATION_LABEL_CACHE_KEY = "medico:last-known-location-label";

interface CurrentLocationState {
  location: Coordinates | null;
  locationLabel: string | null;
  isLoading: boolean;
  isResolvingAddress: boolean;
  error: string | null;
  requestLocation: () => void;
}

interface UseCurrentLocationOptions {
  autoRequest?: boolean;
}

export function useCurrentLocation(
  options: UseCurrentLocationOptions = {},
): CurrentLocationState {
  const { autoRequest = true } = options;
  const [location, setLocation] = useState<Coordinates | null>(() => {
    try {
      const cached = localStorage.getItem(LOCATION_CACHE_KEY);
      return cached ? (JSON.parse(cached) as Coordinates) : null;
    } catch {
      return null;
    }
  });
  const [locationLabel, setLocationLabel] = useState<string | null>(() => {
    try {
      return localStorage.getItem(LOCATION_LABEL_CACHE_KEY);
    } catch {
      return null;
    }
  });
  const [isLoading, setIsLoading] = useState(autoRequest && !location);
  const [isResolvingAddress, setIsResolvingAddress] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const requestLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported in this browser.");
      setIsLoading(false);
      return;
    }

    setIsLoading(!location);
    setError(null);

    const handleSuccess = (position: GeolocationPosition) => {
      const nextLocation = {
        lat: position.coords.latitude,
        lng: position.coords.longitude,
      };

      setLocation(nextLocation);
      try {
        localStorage.setItem(LOCATION_CACHE_KEY, JSON.stringify(nextLocation));
      } catch {
        // Ignore localStorage failures and keep the live location in memory.
      }
      setIsLoading(false);
    };

    const handleFailure = (geoError: GeolocationPositionError) => {
      setError(geoError.message || "Unable to access your current location.");
      setLocation(null);
      setLocationLabel(null);
      try {
        localStorage.removeItem(LOCATION_CACHE_KEY);
        localStorage.removeItem(LOCATION_LABEL_CACHE_KEY);
      } catch {
        // Ignore localStorage failures and fall back to in-memory state.
      }
      setIsLoading(false);
    };

    navigator.geolocation.getCurrentPosition(
      handleSuccess,
      () => {
        navigator.geolocation.getCurrentPosition(handleSuccess, handleFailure, {
          enableHighAccuracy: true,
          timeout: 8_000,
          maximumAge: 60_000,
        });
      },
      {
        enableHighAccuracy: false,
        timeout: 2_500,
        maximumAge: 300_000,
      },
    );
  }, [location]);

  useEffect(() => {
    if (autoRequest) {
      requestLocation();
    } else {
      setIsLoading(false);
    }
  }, [autoRequest, requestLocation]);

  useEffect(() => {
    if (!location) {
      setIsResolvingAddress(false);
      return;
    }

    const controller = new AbortController();

    async function resolveAddress() {
      try {
        setIsResolvingAddress(true);
        const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${location.lat}&lon=${location.lng}&zoom=16&addressdetails=1`,
          {
            headers: {
              Accept: "application/json",
            },
            signal: controller.signal,
          },
        );

        if (!response.ok) {
          throw new Error("Unable to fetch your current address.");
        }

        const data = (await response.json()) as {
          address?: Record<string, string>;
          display_name?: string;
        };

        const shortAddress = [
          data.address?.suburb,
          data.address?.neighbourhood,
          data.address?.city ?? data.address?.town ?? data.address?.village,
          data.address?.state_district,
          data.address?.state,
        ]
          .filter(Boolean)
          .filter((part, index, parts) => parts.indexOf(part) === index)
          .slice(0, 3)
          .join(", ");

        const nextLabel = shortAddress || data.display_name || null;
        setLocationLabel(nextLabel);
        try {
          if (nextLabel) {
            localStorage.setItem(LOCATION_LABEL_CACHE_KEY, nextLabel);
          } else {
            localStorage.removeItem(LOCATION_LABEL_CACHE_KEY);
          }
        } catch {
          // Ignore localStorage failures and keep the resolved label in memory.
        }
      } catch (fetchError) {
        if (fetchError instanceof DOMException && fetchError.name === "AbortError") {
          return;
        }

        setLocationLabel(null);
      } finally {
        if (!controller.signal.aborted) {
          setIsResolvingAddress(false);
        }
      }
    }

    void resolveAddress();

    return () => {
      controller.abort();
    };
  }, [location]);

  return {
    location,
    locationLabel,
    isLoading,
    isResolvingAddress,
    error,
    requestLocation,
  };
}
