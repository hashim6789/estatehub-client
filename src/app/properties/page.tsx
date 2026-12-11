"use client";

import { Suspense, use, useMemo, useState } from "react";
import Link from "next/link";
import PropertyCard from "@/src/components/properties/PropertyCard";
import { ErrorState, Loader, Pagination } from "@/src/components/ui";
import { usePaginatedList } from "@/src/hooks/usePaginatedList";
import { useAuth } from "@/src/providers/AuthProvider";
import type { Property, PropertyListParams, PropertySort, PropertyType } from "@/src/types/property.type";
import { listProperties } from "@/src/services/property.service";
import {
  PROPERTY_QUERY_KEYS,
  PROPERTY_UI,
  PROPERTY_MESSAGES,
  ROUTES,
  propertyTypeOptions,
} from "@/src/constants";

const ITEMS_PER_PAGE = 6;

type PropertyFilters = {
  location: string;
  minPrice: string;
  maxPrice: string;
  type: string;
  bedrooms: string;
  sort: PropertySort;
};

type PropertySearchParams = Record<string, string | string[] | undefined>;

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

function PropertiesPageContent({
  searchParams,
}: {
  searchParams: Promise<PropertySearchParams>;
}) {
  const params = use(searchParams);
  const initialFilters = filtersFromSearchParams(params);

  return (
    <PropertiesContent
      key={JSON.stringify(initialFilters)}
      initialFilters={initialFilters}
    />
  );
}

export default function PropertiesPage({
  searchParams,
}: {
  searchParams: Promise<PropertySearchParams>;
}) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen">
          <Loader text={PROPERTY_UI.LOADING_PROPERTIES} />
        </main>
      }
    >
      <PropertiesPageContent searchParams={searchParams} />
    </Suspense>
  );
}

function PropertiesContent({ initialFilters }: { initialFilters: PropertyFilters }) {
  const { user, isLoading } = useAuth();
  const [draft, setDraft] = useState<PropertyFilters>(initialFilters);
  const [applied, setApplied] = useState<PropertyFilters>(initialFilters);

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

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{PROPERTY_UI.LIST_TITLE}</h1>
            <p className="mt-2 text-gray-600">{PROPERTY_UI.LIST_SUBTITLE}</p>
          </div>
          {!isLoading && user && (
            <Link href={ROUTES.PROPERTIES_NEW} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">{PROPERTY_UI.ADD_PROPERTY}</Link>
          )}
        </div>

        <section className="mb-8 rounded-xl bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold">{PROPERTY_UI.SEARCH_FILTER}</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <input value={draft.location} onChange={(e) => updateDraft("location", e.target.value)} placeholder={PROPERTY_UI.SEARCH_LOCATION} className="rounded-lg border border-gray-300 bg-white p-3 text-gray-900 placeholder:text-gray-400 outline-none focus:border-blue-500" />
            <input type="number" min="0" value={draft.minPrice} onChange={(e) => updateDraft("minPrice", e.target.value)} placeholder={PROPERTY_UI.MIN_PRICE} className="rounded-lg border border-gray-300 bg-white p-3 text-gray-900 placeholder:text-gray-400 outline-none focus:border-blue-500" />
            <input type="number" min="0" value={draft.maxPrice} onChange={(e) => updateDraft("maxPrice", e.target.value)} placeholder={PROPERTY_UI.MAX_PRICE} className="rounded-lg border border-gray-300 bg-white p-3 text-gray-900 placeholder:text-gray-400 outline-none focus:border-blue-500" />
            <select value={draft.type} onChange={(e) => updateDraft("type", e.target.value)} className="rounded-lg border border-gray-300 bg-white p-3 text-gray-900 placeholder:text-gray-400 outline-none focus:border-blue-500">
              <option value="">{PROPERTY_UI.ALL_TYPES}</option>
              {propertyTypeOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <select value={draft.bedrooms} onChange={(e) => updateDraft("bedrooms", e.target.value)} className="rounded-lg border border-gray-300 bg-white p-3 text-gray-900 placeholder:text-gray-400 outline-none focus:border-blue-500">
              <option value="">{PROPERTY_UI.ANY_BEDROOMS}</option>
              <option value="1">{PROPERTY_UI.BEDROOMS_1}</option>
              <option value="2">{PROPERTY_UI.BEDROOMS_2}</option>
              <option value="3">{PROPERTY_UI.BEDROOMS_3}</option>
              <option value="4">{PROPERTY_UI.BEDROOMS_4}</option>
            </select>
            <select value={draft.sort} onChange={(e) => updateDraft("sort", e.target.value)} className="rounded-lg border border-gray-300 bg-white p-3 text-gray-900 placeholder:text-gray-400 outline-none focus:border-blue-500">
              <option value="newest">{PROPERTY_UI.SORT_NEWEST}</option>
              <option value="low-to-high">{PROPERTY_UI.SORT_LOW_HIGH}</option>
              <option value="high-to-low">{PROPERTY_UI.SORT_HIGH_LOW}</option>
            </select>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <button onClick={applyFilters} className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700">{PROPERTY_UI.APPLY_FILTERS}</button>
            <button onClick={resetFilters} className="rounded-lg bg-gray-900 px-5 py-2 text-white hover:bg-gray-700">{PROPERTY_UI.RESET_FILTERS}</button>
          </div>
        </section>

        <div className="mb-5 flex items-center justify-between">
          <p className="text-gray-600">{pagination.total} {PROPERTY_UI.PROPERTIES_FOUND}</p>
        </div>

        {error ? (
          <ErrorState message={error} onRetry={reload} className="mb-4" />
        ) : loading ? (
          <Loader text={PROPERTY_UI.LOADING_PROPERTIES} />
        ) : items.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((property) => <PropertyCard key={property.id} property={property} />)}
          </div>
        ) : (
          <div className="rounded-xl bg-white p-12 text-center shadow-sm">
            <h2 className="text-xl font-semibold">{PROPERTY_UI.NO_RESULTS}</h2>
            <p className="mt-2 text-gray-500">{PROPERTY_UI.NO_RESULTS_HINT}</p>
            <button onClick={resetFilters} className="mt-4 rounded-lg bg-blue-600 px-5 py-2 text-white">{PROPERTY_UI.CLEAR_FILTERS}</button>
          </div>
        )}

        <Pagination page={page} totalPages={pagination.totalPages} onPageChange={goToPage} />
      </div>
    </main>
  );
}
