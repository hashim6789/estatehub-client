"use client";

import Link from "next/link";
import { FormBuilder } from "@/src/components/form";
import { propertySchema, type PropertyFormData } from "@/src/validations/property/property.schema";
import { propertyFormFields, propertyDefaultValues } from "@/src/constants";
import { useProperties } from "@/src/hooks/property/useProperties";

export default function EditPropertyPage() {
  const { user, isLoading, loading, serverError, initial, visibleImages, markImageForRemoval, onUpdate } = useProperties("edit");

  if (isLoading || !user || loading) return <main className="mx-auto max-w-3xl px-6 py-16 text-gray-600">Loading...</main>;

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow-lg">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Edit Property</h1>
            <p className="mt-1 text-gray-600">Update your property listing.</p>
          </div>
          <Link href="/dashboard/properties" className="text-sm text-blue-600 hover:underline">Back to list</Link>
        </div>

        {visibleImages.length > 0 && (
          <div className="mb-6">
            <p className="mb-2 text-sm font-medium text-gray-700">Current Images</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {visibleImages.map((img) => (
                <div key={img.id} className="relative overflow-hidden rounded-lg border">
                  <img src={img.url} alt="Property" className="h-28 w-full object-cover" />
                  <button
                    type="button"
                    onClick={() => markImageForRemoval(img.id)}
                    className="absolute right-1 top-1 rounded bg-white/90 px-2 py-1 text-xs text-red-600 shadow"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
            <p className="mt-2 text-xs text-gray-500">New uploads will be added. Removed images are deleted on save.</p>
          </div>
        )}

        <FormBuilder<PropertyFormData>
          schema={propertySchema}
          defaultValues={initial ?? propertyDefaultValues}
          fields={propertyFormFields}
          submitLabel="Update Property"
          serverError={serverError}
          onSubmit={onUpdate}
        />
      </div>
    </main>
  );
}
