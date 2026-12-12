"use client";

import { Suspense } from "react";
import Link from "next/link";
import PropertyCard from "@/src/components/properties/PropertyCard";
import { ErrorState, Loader, Pagination } from "@/src/components/ui";
import { usePropertyList, type PropertySearchParams } from "@/src/hooks/property/usePropertyList";
import { PROPERTY_UI, ROUTES, listingTypeOptions, propertyTypeOptions } from "@/src/constants";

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
      <PropertiesContent searchParams={searchParams} />
    </Suspense>
  );
}

function PropertiesContent({ searchParams }: { searchParams: Promise<PropertySearchParams> }) {
  const {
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
  } = usePropertyList(searchParams);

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
            <input value={draft.location} onChange={(e) => updateDraft("location", e.target.value)} placeholder={PROPERTY_UI.SEARCH_LOCATION} aria-label={PROPERTY_UI.SEARCH_LOCATION} className="rounded-lg border border-gray-300 bg-white p-3 text-gray-900 placeholder:text-gray-400 outline-none focus:border-blue-500" />
            <input type="number" min="0" value={draft.minPrice} onChange={(e) => updateDraft("minPrice", e.target.value)} placeholder={PROPERTY_UI.MIN_PRICE} aria-label={PROPERTY_UI.MIN_PRICE} className="rounded-lg border border-gray-300 bg-white p-3 text-gray-900 placeholder:text-gray-400 outline-none focus:border-blue-500" />
            <input type="number" min="0" value={draft.maxPrice} onChange={(e) => updateDraft("maxPrice", e.target.value)} placeholder={PROPERTY_UI.MAX_PRICE} aria-label={PROPERTY_UI.MAX_PRICE} className="rounded-lg border border-gray-300 bg-white p-3 text-gray-900 placeholder:text-gray-400 outline-none focus:border-blue-500" />
            <select value={draft.type} onChange={(e) => updateDraft("type", e.target.value)} aria-label={PROPERTY_UI.ALL_TYPES} className="rounded-lg border border-gray-300 bg-white p-3 text-gray-900 placeholder:text-gray-400 outline-none focus:border-blue-500">
              <option value="">{PROPERTY_UI.ALL_TYPES}</option>
              {propertyTypeOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <select value={draft.listingType} onChange={(e) => updateDraft("listingType", e.target.value)} aria-label={PROPERTY_UI.ALL_LISTING_TYPES} className="rounded-lg border border-gray-300 bg-white p-3 text-gray-900 placeholder:text-gray-400 outline-none focus:border-blue-500">
              <option value="">{PROPERTY_UI.ALL_LISTING_TYPES}</option>
              {listingTypeOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <select value={draft.bedrooms} onChange={(e) => updateDraft("bedrooms", e.target.value)} aria-label={PROPERTY_UI.ANY_BEDROOMS} className="rounded-lg border border-gray-300 bg-white p-3 text-gray-900 placeholder:text-gray-400 outline-none focus:border-blue-500">
              <option value="">{PROPERTY_UI.ANY_BEDROOMS}</option>
              <option value="1">{PROPERTY_UI.BEDROOMS_1}</option>
              <option value="2">{PROPERTY_UI.BEDROOMS_2}</option>
              <option value="3">{PROPERTY_UI.BEDROOMS_3}</option>
              <option value="4">{PROPERTY_UI.BEDROOMS_4}</option>
            </select>
            <select value={draft.sort} onChange={(e) => updateDraft("sort", e.target.value)} aria-label={PROPERTY_UI.SORT_NEWEST} className="rounded-lg border border-gray-300 bg-white p-3 text-gray-900 placeholder:text-gray-400 outline-none focus:border-blue-500">
              <option value="newest">{PROPERTY_UI.SORT_NEWEST}</option>
              <option value="low-to-high">{PROPERTY_UI.SORT_LOW_HIGH}</option>
              <option value="high-to-low">{PROPERTY_UI.SORT_HIGH_LOW}</option>
            </select>
          </div>
          {filterError && (
            <p role="alert" className="mt-3 text-sm text-red-600">{filterError}</p>
          )}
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
