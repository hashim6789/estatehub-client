"use client";

import Link from "next/link";
import { FormBuilder } from "@/src/components/form";
import { propertySchema, type PropertyFormData } from "@/src/validations/property/property.schema";
import { propertyFormFields, propertyDefaultValues } from "@/src/constants";
import { useProperties } from "@/src/hooks/property/useProperties";

export default function NewPropertyPage() {
  const { user, isLoading, serverError, onCreate } = useProperties("create");

  if (isLoading || !user) return <main className="mx-auto max-w-3xl px-6 py-16 text-gray-600">Loading...</main>;

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow-lg">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Add Property</h1>
            <p className="mt-1 text-gray-600">Create a new property listing.</p>
          </div>
          <Link href="/dashboard/properties" className="text-sm text-blue-600 hover:underline">Back to list</Link>
        </div>

        <FormBuilder<PropertyFormData>
          schema={propertySchema}
          defaultValues={propertyDefaultValues}
          fields={propertyFormFields}
          submitLabel="Create Property"
          serverError={serverError}
          onSubmit={onCreate}
        />
      </div>
    </main>
  );
}
