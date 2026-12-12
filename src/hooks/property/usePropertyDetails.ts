"use client";

import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@/src/providers/AuthProvider";
import { getProperty, getSimilarProperties } from "@/src/services/property.service";
import { ApiError } from "@/src/configs";
import { PROPERTY_UI, PROPERTY_IMAGE_FALLBACK } from "@/src/constants";
import type { Property } from "@/src/types/property.type";

/**
 * All state/logic for the property detail page: fetches the property and
 * its similar properties (in parallel — similar only needs the id, and its
 * failure must never break or delay the detail page), the image gallery
 * index, and the derived display values. The page component only renders JSX.
 */
export function usePropertyDetails(id: string, initialProperty?: Property | null) {
  const { user, isLoading } = useAuth();
  const [property, setProperty] = useState<Property | null>(initialProperty ?? null);
  const [similarProperties, setSimilarProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(!initialProperty);
  const [error, setError] = useState<string | null>(null);
  const [errorStatus, setErrorStatus] = useState<number | null>(null);
  const [imageIndex, setImageIndex] = useState(0);
  const [reloadToken, setReloadToken] = useState(0);

  const retry = useCallback(() => setReloadToken((token) => token + 1), []);

  // Reset everything for a new id/retry during render (same pattern as
  // usePaginatedList): stale property/gallery state from the previous
  // property must never render (or be submitted against).
  const resetKey = `${id}:${reloadToken}`;
  const [prevResetKey, setPrevResetKey] = useState(resetKey);
  if (prevResetKey !== resetKey) {
    setPrevResetKey(resetKey);
    setProperty(initialProperty ?? null);
    setSimilarProperties([]);
    setError(null);
    setErrorStatus(null);
    setImageIndex(0);
    setLoading(!initialProperty);
  }

  useEffect(() => {
    let active = true;

    // When the server already supplied this property (ISR page), skip the detail fetch.
    const similarPromise = getSimilarProperties(id).catch(() => [] as Property[]);

    if (initialProperty) {
      void similarPromise.then((similar) => {
        if (active) setSimilarProperties(similar);
      });
      return () => {
        active = false;
      };
    }

    (async () => {
      try {
        const result = await getProperty(id);
        if (!active) return;
        setProperty(result);
        setLoading(false);
      } catch (err: unknown) {
        if (!active) return;
        setError(err instanceof ApiError ? err.message : PROPERTY_UI.NOT_FOUND);
        setErrorStatus(err instanceof ApiError ? err.status : null);
        setLoading(false);
      }

      const similar = await similarPromise;
      if (active) setSimilarProperties(similar);
    })();

    return () => {
      active = false;
    };
  }, [id, reloadToken, initialProperty]);

  const canEdit = !isLoading && user?.id === property?.ownerId;
  const location = property
    ? property.location || [property.city, property.address].filter(Boolean).join(", ")
    : "";
  const images = property
    ? property.images?.length
      ? property.images.map((i) => i.url)
      : [property.image || PROPERTY_IMAGE_FALLBACK]
    : [];
  const type = property ? property.type || property.propertyType : undefined;

  const prev = () => {
    if (!images.length) return;
    setImageIndex((i) => (i - 1 + images.length) % images.length);
  };
  const next = () => {
    if (!images.length) return;
    setImageIndex((i) => (i + 1) % images.length);
  };

  return {
    property,
    similarProperties,
    loading,
    error,
    errorStatus,
    retry,
    canEdit,
    location,
    images,
    imageIndex,
    type,
    prev,
    next,
  };
}
