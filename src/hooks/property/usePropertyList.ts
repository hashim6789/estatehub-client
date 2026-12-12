"use client";

import { use, useMemo, useState } from "react";
import { usePaginatedList } from "@/src/hooks/usePaginatedList";
import { useAuth } from "@/src/providers/AuthProvider";
import { listProperties } from "@/src/services/property.service";
import { PROPERTY_MESSAGES, PROPERTY_QUERY_KEYS, propertyTypeOptions } from "@/src/constants";
import type { Property, PropertyListParams, PropertySort, PropertyType } from "@/src/types/property.type";

export type PropertyFilters = {
  location: string;
  minPrice: string;
  maxPrice: string;
  type: string;
  bedrooms: string;
  sort: PropertySort;
};

export type PropertySearchParams = Record<string, string | string[] | undefined>;

const ITEMS_PER_PAGE = 6;

const emptyFilters: PropertyFilters = {
  location: "",
  minPrice: "",
  maxPrice: "",
  type: "",
  bedrooms: "",
  sort: "newest",
};

const firstValue = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value;

const isPropertyType = (value: string | undefined): value is PropertyType =>
  propertyTypeOptions.some((option) => option.value === value);

const isPropertySort = (value: string | undefined): value is PropertySort =>
  value === "low-to-high" || value === "high-to-low";

const filtersFromSearchParams = (params: PropertySearchParams): PropertyFilters => {
  const rawType =
    firstValue(params[PROPERTY_QUERY_KEYS.PROPERTY_TYPE]) ??
    firstValue(params[PROPERTY_QUERY_KEYS.TYPE]);
  const rawSort = firstValue(params[PROPERTY_QUERY_KEYS.SORT]);

  return {
    location:
      firstValue(params[PROPERTY_QUERY_KEYS.LOCATION]) ??
      firstValue(params[PROPERTY_QUERY_KEYS.CITY]) ??
      "",
    minPrice: firstValue(params[PROPERTY_QUERY_KEYS.MIN_PRICE]) ?? "",
    maxPrice: firstValue(params[PROPERTY_QUERY_KEYS.MAX_PRICE]) ?? "",
    type: isPropertyType(rawType) ? rawType : "",
    bedrooms: firstValue(params[PROPERTY_QUERY_KEYS.BEDROOMS]) ?? "",
    sort: isPropertySort(rawSort) ? rawSort : "newest",
  };
};

/**
 * All state/logic for the public property listing page: URL search-param
 * filters (draft vs applied), the paginated query, and auth state for the
 * "Add Property" action. The page component only renders JSX from this.
 */
export function usePropertyList(searchParams: Promise<PropertySearchParams>) {
  const params = use(searchParams);
  const initialFilters = filtersFromSearchParams(params);
  const filtersKey = JSON.stringify(initialFilters);

  const { user, isLoading } = useAuth();
  const [draft, setDraft] = useState<PropertyFilters>(initialFilters);
  const [applied, setApplied] = useState<PropertyFilters>(initialFilters);
  const [prevFiltersKey, setPrevFiltersKey] = useState(filtersKey);

  // URL search params changed (e.g. navigated from the home search):
  // reset the form to the new initial filters.
  if (prevFiltersKey !== filtersKey) {
    setPrevFiltersKey(filtersKey);
    setDraft(initialFilters);
    setApplied(initialFilters);
  }

  const query = useMemo<PropertyListParams>(
    () => ({
      location: applied.location.trim() || undefined,
      minPrice: applied.minPrice === "" ? undefined : Number(applied.minPrice),
      maxPrice: applied.maxPrice === "" ? undefined : Number(applied.maxPrice),
      propertyType: applied.type === "" ? undefined : (applied.type as PropertyType),
      bedrooms: applied.bedrooms === "" ? undefined : Number(applied.bedrooms),
      sort: applied.sort,
    }),
    [applied]
  );

  const { items, pagination, page, loading, error, reload, goToPage } = usePaginatedList<
    Property,
    PropertyListParams
  >({
    query,
    load: listProperties,
    limit: ITEMS_PER_PAGE,
    errorMessage: PROPERTY_MESSAGES.LOAD_FAILED,
  });

  const applyFilters = () => {
    setApplied({ ...draft });
    goToPage(1);
  };

  const resetFilters = () => {
    setDraft(emptyFilters);
    setApplied(emptyFilters);
    goToPage(1);
  };

  const updateDraft = (key: keyof PropertyFilters, value: string) =>
    setDraft((prev) => ({ ...prev, [key]: value } as PropertyFilters));

  return {
    user,
    isLoading,
    draft,
    items,
    pagination,
    page,
    loading,
    error,
    reload,
    goToPage,
    applyFilters,
    resetFilters,
    updateDraft,
  };
}
