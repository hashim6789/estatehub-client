"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ApiError } from "@/src/configs";
import type { PaginatedResponse, PaginationMeta } from "@/src/types/pagination.type";

type UsePaginatedListOptions<T, Q extends object> = {
  query: Q;
  load: (params: Q & { page: number; limit: number }) => Promise<PaginatedResponse<T>>;
  limit?: number;
  initialPage?: number;
  errorMessage?: string;
};

export function usePaginatedList<T, Q extends object>({
  query,
  load,
  limit = 6,
  initialPage = 1,
  errorMessage = "Failed to load data",
}: UsePaginatedListOptions<T, Q>) {
  const queryKey = JSON.stringify(query);
  const [request, setRequest] = useState({ queryKey, query, page: initialPage });
  const [items, setItems] = useState<T[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta>({
    page: initialPage,
    limit,
    total: 0,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState(0);

  const loadRef = useRef(load);

  useEffect(() => {
    loadRef.current = load;
  });

  if (request.queryKey !== queryKey) {
    setRequest({ queryKey, query, page: initialPage });
  }

  useEffect(() => {
    let active = true;

    (async () => {
      setLoading(true);
      setError(null);
      try {
        const result = await loadRef.current({
          ...request.query,
          page: request.page,
          limit,
        });
        if (!active) return;
        setItems(result.items);
        setPagination(result.pagination);
        // The result set shrank under us (e.g. last item on the page was
        // closed/deleted): clamp back to the last valid page instead of
        // stranding the user on an empty phantom page.
        if (
          result.items.length === 0 &&
          result.pagination.total > 0 &&
          request.page > result.pagination.totalPages
        ) {
          setRequest((prev) => ({ ...prev, page: result.pagination.totalPages }));
        }
      } catch (err) {
        if (!active) return;
        setError(err instanceof ApiError ? err.message : errorMessage);
        setItems([]);
        setPagination((prev) => ({ ...prev, total: 0, totalPages: 1 }));
      } finally {
        if (active) setLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [request, limit, reloadToken, errorMessage]);

  const reload = useCallback(() => setReloadToken((token) => token + 1), []);

  const goToPage = useCallback((nextPage: number) => {
    setRequest((prev) => ({
      ...prev,
      page: Math.max(1, Math.trunc(nextPage)),
    }));
  }, []);

  return {
    items,
    pagination,
    page: request.page,
    loading,
    error,
    reload,
    goToPage,
  };
}
