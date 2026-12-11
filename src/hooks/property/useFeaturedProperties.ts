"use client";

import { useCallback, useEffect, useState } from "react";
import { ApiError } from "@/src/configs";
import { PROPERTY_MESSAGES } from "@/src/constants";
import { listFeaturedProperties } from "@/src/services/property.service";
import type { Property } from "@/src/types/property.type";

export function useFeaturedProperties(limit = 3) {
  const [items, setItems] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState(0);

  const reload = useCallback(() => setReloadToken((token) => token + 1), []);

  useEffect(() => {
    let active = true;

    (async () => {
      setLoading(true);
      setError(null);
      try {
        const properties = await listFeaturedProperties(limit);
        if (active) setItems(properties);
      } catch (err) {
        if (active) setError(err instanceof ApiError ? err.message : PROPERTY_MESSAGES.LOAD_FAILED);
      } finally {
        if (active) setLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [limit, reloadToken]);

  return { items, loading, error, reload };
}
