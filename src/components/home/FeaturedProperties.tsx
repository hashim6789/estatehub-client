"use client";

import Link from "next/link";
import PropertyCard from "@/src/components/properties/PropertyCard";
import { ErrorState, Loader } from "@/src/components/ui";
import { useFeaturedProperties } from "@/src/hooks/property/useFeaturedProperties";
import { HOME_UI, PROPERTY_UI, ROUTES } from "@/src/constants";

export default function FeaturedProperties() {
  const { items, loading, error, reload } = useFeaturedProperties(3);

  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">{HOME_UI.FEATURED_TITLE}</h2>
        <p className="mt-2 text-gray-500">{HOME_UI.FEATURED_SUBTITLE}</p>
      </div>

      {loading ? (
        <Loader text={PROPERTY_UI.LOADING_PROPERTIES} />
      ) : error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : items.length === 0 ? (
        <div className="rounded-xl bg-white p-10 text-center shadow-sm">
          <p className="text-gray-600">{HOME_UI.FEATURED_EMPTY}</p>
          <Link href={ROUTES.PROPERTIES} className="mt-4 inline-block text-blue-600 hover:underline">
            {HOME_UI.FEATURED_BROWSE}
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      )}
    </section>
  );
}
