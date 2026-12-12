"use client";

import { use, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { usePaginatedList } from "@/src/hooks/usePaginatedList";
import { useAuth } from "@/src/providers/AuthProvider";
import { listProperties } from "@/src/services/property.service";
import {
  PROPERTY_MESSAGES,
  PROPERTY_QUERY_KEYS,
  PROPERTY_VALIDATION,
  ROUTES,
  propertySearchRoute,
  propertyTypeOptions,
} from "@/src/constants";
import type { ListingType, Property, PropertyListParams, PropertySort, PropertyType } from "@/src/types/property.type";

export type PropertyFilters = {
  location: string;
  minPrice: string;
  maxPrice: string;
  type: string;
  listingType: string;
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
  listingType: "",
  bedrooms: "",
  sort: "newest",
};

const firstValue = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value;

const isPropertyType = (value: string | undefined): value is PropertyType =>
  propertyTypeOptions.some((option) => option.value === value);

const isPropertySort = (value: string | undefined): value is PropertySort =>
  value === "low-to-high" || value === "high-to-low";

const isListingType = (value: string | undefined): value is ListingType =>
  value === "SALE" || value === "RENT";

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
    listingType: (() => {
      const raw = firstValue(params[PROPERTY_QUERY_KEYS.LISTING_TYPE]);
      return isListingType(raw) ? raw : "";
    })(),
    bedrooms: firstValue(params[PROPERTY_QUERY_KEYS.BEDROOMS]) ?? "",
    sort: isPropertySort(rawSort) ? rawSort : "newest",
  };
};

export function usePropertyList(searchParams: Promise<PropertySearchParams>) {
  const router = useRouter();
  const params = use(searchParams);
  const initialFilters = filtersFromSearchParams(params);
  const filtersKey = JSON.stringify(initialFilters);

  const { user, isLoading } = useAuth();
  const [draft, setDraft] = useState<PropertyFilters>(initialFilters);
  const [applied, setApplied] = useState<PropertyFilters>(initialFilters);
  const [prevFiltersKey, setPrevFiltersKey] = useState(filtersKey);
  const [filterError, setFilterError] = useState<string | null>(null);

  // URL params changed (e.g. navigated from home search): reset filters.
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
      listingType: applied.listingType === "" ? undefined : (applied.listingType as ListingType),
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
    const min = draft.minPrice === "" ? undefined : Number(draft.minPrice);
    const max = draft.maxPrice === "" ? undefined : Number(draft.maxPrice);

    if ((min !== undefined && min < 0) || (max !== undefined && max < 0)) {
      setFilterError(PROPERTY_VALIDATION.PRICE_NEGATIVE);
      return;
    }
    if (min !== undefined && max !== undefined && min > max) {
      setFilterError(PROPERTY_VALIDATION.PRICE_RANGE);
      return;
    }

    setFilterError(null);
    setApplied({ ...draft });
    goToPage(1);
    router.replace(
      propertySearchRoute({
        location: draft.location,
        propertyType: draft.type || undefined,
        listingType: draft.listingType || undefined,
        minPrice: draft.minPrice || undefined,
        maxPrice: draft.maxPrice || undefined,
        bedrooms: draft.bedrooms || undefined,
        sort: draft.sort,
      }),
      { scroll: false }
    );
  };

  const resetFilters = () => {
    setFilterError(null);
    setDraft(emptyFilters);
    setApplied(emptyFilters);
    goToPage(1);
    router.replace(ROUTES.PROPERTIES, { scroll: false });
  };

  const updateDraft = (key: keyof PropertyFilters, value: string) => {
    setFilterError(null);
    setDraft((prev) => ({ ...prev, [key]: value } as PropertyFilters));
  };

  return {
    user,
    isLoading,
    draft,
    items,
    pagination,
    page,
    loading,
    error,
    filterError,
    reload,
    goToPage,
    applyFilters,
    resetFilters,
    updateDraft,
  };
}
