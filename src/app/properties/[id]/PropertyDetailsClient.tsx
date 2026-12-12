"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import PropertyInquiryForm from "@/src/components/properties/PropertyInquiryForm";
import SimilarProperties from "@/src/components/properties/SimilarProperties";
import { ErrorState, Loader } from "@/src/components/ui";
import { usePropertyDetails } from "@/src/hooks/property/usePropertyDetails";
import { PROPERTY_UI, ROUTES, SHARED_UI, propertyEditRoute } from "@/src/constants";
import type { Property } from "@/src/types/property.type";

type PropertyDetailsClientProps = {
  id: string;
  initialProperty?: Property | null;
};

export default function PropertyDetailsClient({ id, initialProperty }: PropertyDetailsClientProps) {
  const {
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
  } = usePropertyDetails(id, initialProperty);

  if (loading) {
    return (
      <main className="mx-auto max-w-4xl">
        <Loader text={SHARED_UI.LOADING} />
      </main>
    );
  }
  if (error || !property) {
    return (
      <main className="mx-auto max-w-4xl p-10">
        <ErrorState
          title={errorStatus === 404 ? PROPERTY_UI.NOT_FOUND : SHARED_UI.SOMETHING_WENT_WRONG}
          message={error}
          onRetry={errorStatus === 404 ? undefined : retry}
        >
          <Link href={ROUTES.PROPERTIES} className="text-blue-600 hover:underline">{PROPERTY_UI.BACK_TO_PROPERTIES}</Link>
        </ErrorState>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex items-center justify-between">
          <Link href={ROUTES.PROPERTIES} className="text-blue-600 hover:underline">{PROPERTY_UI.BACK_TO_PROPERTIES}</Link>
          {canEdit && (
            <Link href={propertyEditRoute(property.id)} className="rounded-lg border px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">{PROPERTY_UI.EDIT}</Link>
          )}
        </div>

        <div className="relative">
          <div className="relative h-72 w-full overflow-hidden rounded-xl sm:h-96">
            <Image src={images[imageIndex]} alt={property.title} fill priority={imageIndex === 0} className="object-cover" sizes="(max-width: 1152px) 100vw, 1152px" />
          </div>
          {images.length > 1 && (
            <>
              <button type="button" onClick={prev} aria-label={PROPERTY_UI.PREV_IMAGE} className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-gray-800 shadow hover:bg-white">
                <ChevronLeft size={22} />
              </button>
              <button type="button" onClick={next} aria-label={PROPERTY_UI.NEXT_IMAGE} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-gray-800 shadow hover:bg-white">
                <ChevronRight size={22} />
              </button>
              <div className="absolute bottom-3 right-3 rounded bg-black/60 px-2 py-1 text-xs text-white">{imageIndex + 1} / {images.length}</div>
            </>
          )}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          <section className="space-y-6 lg:col-span-2">
            <div>
              <p className="text-sm font-medium text-blue-600">{type}</p>
              <h1 className="mt-2 text-3xl font-bold text-gray-900">{property.title}</h1>
              <p className="mt-2 text-gray-600">{location}</p>
              <p className="mt-4 text-3xl font-bold text-blue-700">{SHARED_UI.CURRENCY}{Number(property.price).toLocaleString("en-IN")}</p>
            </div>

            <div className="grid grid-cols-3 gap-3 rounded-xl bg-white p-5 shadow-sm">
              <div><p className="text-2xl font-bold">{property.bedrooms}</p><p className="text-sm text-gray-500">{PROPERTY_UI.BEDROOMS}</p></div>
              <div><p className="text-2xl font-bold">{property.bathrooms}</p><p className="text-sm text-gray-500">{PROPERTY_UI.BATHROOMS}</p></div>
              <div><p className="text-2xl font-bold">{property.area}</p><p className="text-sm text-gray-500">{PROPERTY_UI.SQFT}</p></div>
            </div>

            <section className="rounded-xl bg-white p-6 shadow-sm">
              <h2 className="mb-3 text-xl font-semibold">{PROPERTY_UI.DESCRIPTION}</h2>
              <p className="leading-7 text-gray-600">{property.description || PROPERTY_UI.NO_DESCRIPTION}</p>
            </section>
          </section>

          <aside className="h-fit rounded-xl bg-white p-6 shadow-sm">
            <PropertyInquiryForm key={property.id} propertyId={property.id} />
          </aside>
        </div>

        <SimilarProperties properties={similarProperties} />
      </div>
    </main>
  );
}
