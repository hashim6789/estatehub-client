"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/src/providers/AuthProvider";
import { getProperty, getSimilarProperties } from "@/src/services/property.service";
import { ApiError } from "@/src/configs";
import { PROPERTY_UI, PROPERTY_IMAGE_FALLBACK } from "@/src/constants";
import type { Property } from "@/src/types/property.type";

/**
 * All state/logic for the property detail page: fetches the property and
 * its similar properties (in parallel — similar only needs the id, and its
 * failure must never break the detail page), the image gallery index, and
 * the derived display values. The page component only renders JSX.
 */
export function usePropertyDetails(id: string) {
  const { user, isLoading } = useAuth();
  const [property, setProperty] = useState<Property | null>(null);
  const [similarProperties, setSimilarProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [imageIndex, setImageIndex] = useState(0);

  useEffect(() => {
    (async () => {
      const similarPromise = getSimilarProperties(id).catch(() => []);
      try {
        setProperty(await getProperty(id));
      } catch (err: unknown) {
        setError(err instanceof ApiError ? err.message : PROPERTY_UI.NOT_FOUND);
      } finally {
        setSimilarProperties(await similarPromise);
        setLoading(false);
      }
    })();
  }, [id]);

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
    canEdit,
    location,
    images,
    imageIndex,
    type,
    prev,
    next,
  };
}
