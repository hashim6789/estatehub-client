"use client";

import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { FormBuilder } from "@/src/components/form";
import { ErrorState, Loader } from "@/src/components/ui";
import { propertySchema, type PropertyFormData } from "@/src/validations/property/property.schema";
import { propertyFormFields, propertyDefaultValues, PROPERTY_UI, ROUTES, SHARED_UI } from "@/src/constants";
import { useProperties } from "@/src/hooks/property/useProperties";

function EditPropertyContent() {
  const { user, isLoading, loading, serverError, loadError, retryLoad, initial, visibleImages, markImageForRemoval, onUpdate } = useProperties("edit");

  if (isLoading || !user || loading) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-16">
        <Loader text={SHARED_UI.LOADING} />
      </main>
    );
  }

  if (loadError) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-16">
        <ErrorState message={loadError} onRetry={retryLoad}>
          <Link href={ROUTES.DASHBOARD_PROPERTIES} className="text-blue-600 hover:underline">{PROPERTY_UI.BACK_TO_LIST}</Link>
        </ErrorState>
      </main>
    );
  }

  const formFields = user.role === "ADMIN" ? propertyFormFields : propertyFormFields.filter((f) => f.name !== "isFeatured");

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow-lg">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{PROPERTY_UI.EDIT_TITLE}</h1>
            <p className="mt-1 text-gray-600">{PROPERTY_UI.EDIT_SUBTITLE}</p>
          </div>
          <Link href={ROUTES.DASHBOARD_PROPERTIES} className="text-sm text-blue-600 hover:underline">{PROPERTY_UI.BACK_TO_LIST}</Link>
        </div>

        {visibleImages.length > 0 && (
          <div className="mb-6">
            <p className="mb-2 text-sm font-medium text-gray-700">{PROPERTY_UI.CURRENT_IMAGES}</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {visibleImages.map((img) => (
                <div key={img.id} className="relative h-28 overflow-hidden rounded-lg border">
                  <Image src={img.url} alt={PROPERTY_UI.CURRENT_IMAGES} fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
                  <button
                    type="button"
                    onClick={() => markImageForRemoval(img.id)}
                    className="absolute right-1 top-1 rounded bg-white/90 px-2 py-1 text-xs text-red-600 shadow"
                  >
                    {PROPERTY_UI.REMOVE}
                  </button>
                </div>
              ))}
            </div>
            <p className="mt-2 text-xs text-gray-500">{PROPERTY_UI.EDIT_IMAGES_NOTE}</p>
          </div>
        )}

        <FormBuilder<PropertyFormData>
          schema={propertySchema}
          defaultValues={initial ?? propertyDefaultValues}
          fields={formFields}
          submitLabel={PROPERTY_UI.UPDATE_SUBMIT}
          serverError={serverError}
          onSubmit={onUpdate}
        />
      </div>
    </main>
  );
}

export default function EditPropertyPage() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-3xl px-6 py-16">
          <Loader text={SHARED_UI.LOADING} />
        </main>
      }
    >
      <EditPropertyContent />
    </Suspense>
  );
}
