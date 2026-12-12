"use client";

import Link from "next/link";
import { FormBuilder } from "@/src/components/form";
import { Loader } from "@/src/components/ui";
import { createPropertySchema, type PropertyFormData } from "@/src/validations/property/property.schema";
import { propertyFormFields, propertyDefaultValues, PROPERTY_UI, ROUTES, SHARED_UI } from "@/src/constants";
import { useProperties } from "@/src/hooks/property/useProperties";

export default function NewPropertyPage() {
  const { user, isLoading, serverError, onCreate } = useProperties("create");

  if (isLoading || !user) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-16">
        <Loader text={SHARED_UI.LOADING} />
      </main>
    );
  }

  const formFields = user.role === "ADMIN" ? propertyFormFields : propertyFormFields.filter((f) => f.name !== "isFeatured");

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow-lg">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{PROPERTY_UI.NEW_TITLE}</h1>
            <p className="mt-1 text-gray-600">{PROPERTY_UI.NEW_SUBTITLE}</p>
          </div>
          <Link href={ROUTES.DASHBOARD_PROPERTIES} className="text-sm text-blue-600 hover:underline">{PROPERTY_UI.BACK_TO_LIST}</Link>
        </div>

        <FormBuilder<PropertyFormData>
          schema={createPropertySchema}
          defaultValues={propertyDefaultValues}
          fields={formFields}
          submitLabel={PROPERTY_UI.CREATE_SUBMIT}
          serverError={serverError}
          onSubmit={onCreate}
        />
      </div>
    </main>
  );
}
