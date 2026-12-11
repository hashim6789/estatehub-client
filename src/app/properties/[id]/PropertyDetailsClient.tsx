"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getProperty } from "@/src/services/property.service";
import { ErrorState, Loader } from "@/src/components/ui";
import { useAuth } from "@/src/providers/AuthProvider";
import type { Property } from "@/src/types/property.type";
import { PROPERTY_UI, PROPERTY_IMAGE_FALLBACK, ROUTES, SHARED_UI, propertyEditRoute } from "@/src/constants";
import { ApiError, toast } from "@/src/configs";

export default function PropertyDetailsClient({ id }: { id: string }) {
  const { user, isLoading } = useAuth();
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [imageIndex, setImageIndex] = useState(0);

  useEffect(() => {
    (async () => {
      try {
        setProperty(await getProperty(id));
      } catch (err: unknown) {
        setError(err instanceof ApiError ? err.message : PROPERTY_UI.NOT_FOUND);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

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
        <ErrorState title={PROPERTY_UI.NOT_FOUND} message={error}>
          <Link href={ROUTES.PROPERTIES} className="text-blue-600 hover:underline">{PROPERTY_UI.BACK_TO_PROPERTIES}</Link>
        </ErrorState>
      </main>
    );
  }

  const canEdit = !isLoading && user?.id === property.ownerId;
  const location = property.location || [property.city, property.address].filter(Boolean).join(", ");
  const images = property.images?.length ? property.images.map((i) => i.url) : [property.image || PROPERTY_IMAGE_FALLBACK];
  const type = property.type || property.propertyType;
  const prev = () => setImageIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setImageIndex((i) => (i + 1) % images.length);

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
          <img src={images[imageIndex]} alt={property.title} className="h-72 w-full rounded-xl object-cover sm:h-96" />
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
            <h2 className="mb-4 text-xl font-semibold">{PROPERTY_UI.SEND_INQUIRY}</h2>
            {submitted ? (
              <p className="rounded-lg bg-green-50 p-4 text-green-700">{PROPERTY_UI.INQUIRY_SUCCESS}</p>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); toast.success(PROPERTY_UI.INQUIRY_SUCCESS); }} className="space-y-4">
                <input required name="name" placeholder={PROPERTY_UI.YOUR_NAME} className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-900 placeholder:text-gray-400 outline-none" />
                <input required type="email" name="email" placeholder={PROPERTY_UI.YOUR_EMAIL} className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-900 placeholder:text-gray-400 outline-none" />
                <textarea required name="message" rows={4} placeholder={PROPERTY_UI.INQUIRY_PLACEHOLDER} className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-900 placeholder:text-gray-400 outline-none" />
                <button type="submit" className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700">{PROPERTY_UI.SUBMIT_INQUIRY}</button>
              </form>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}

