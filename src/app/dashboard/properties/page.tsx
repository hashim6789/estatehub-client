"use client";

import Link from "next/link";
import { useProperties } from "@/src/hooks/property/useProperties";
import { ErrorState, Loader } from "@/src/components/ui";
import { PROPERTY_UI, ROUTES, SHARED_UI, propertyEditRoute } from "@/src/constants";

export default function DashboardPropertiesPage() {
  const { user, isLoading, items, loading, error, onDelete } = useProperties("list");

  if (isLoading || !user) {
    return (
      <main className="mx-auto max-w-7xl px-6 py-16">
        <Loader text={SHARED_UI.LOADING} />
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{PROPERTY_UI.DASHBOARD_TITLE}</h1>
          <p className="mt-1 text-gray-600">{PROPERTY_UI.DASHBOARD_SUBTITLE}</p>
        </div>
        <Link href={ROUTES.PROPERTIES_NEW} className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700">
          {PROPERTY_UI.ADD_PROPERTY}
        </Link>
      </div>

      {error && <ErrorState message={error} className="mb-4" />}

      {loading ? (
        <Loader text={PROPERTY_UI.LOADING_PROPERTIES} />
      ) : items.length === 0 ? (
        <div className="rounded-xl bg-white p-10 text-center shadow-sm">
          <p className="text-gray-600">{PROPERTY_UI.NO_PROPERTIES}</p>
          <Link href={ROUTES.PROPERTIES_NEW} className="mt-4 inline-block text-blue-600 hover:underline">{PROPERTY_UI.CREATE_FIRST}</Link>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b bg-gray-50 text-gray-700">
              <tr>
                <th className="px-4 py-3">{PROPERTY_UI.TABLE_TITLE}</th>
                <th className="px-4 py-3">{PROPERTY_UI.TABLE_CITY}</th>
                <th className="px-4 py-3">{PROPERTY_UI.TABLE_TYPE}</th>
                <th className="px-4 py-3">{PROPERTY_UI.TABLE_PRICE}</th>
                <th className="px-4 py-3">{PROPERTY_UI.TABLE_STATUS}</th>
                <th className="px-4 py-3">{PROPERTY_UI.TABLE_ACTIONS}</th>
              </tr>
            </thead>
            <tbody>
              {items.map((p) => (
                <tr key={p.id} className="border-b last:border-0">
                  <td className="px-4 py-3 font-medium text-gray-900">{p.title}</td>
                  <td className="px-4 py-3 text-gray-600">{p.city || p.location}</td>
                  <td className="px-4 py-3 text-gray-600">{p.propertyType || p.type}</td>
                  <td className="px-4 py-3 text-gray-600">{SHARED_UI.CURRENCY}{Number(p.price).toLocaleString("en-IN")}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2 py-1 text-xs ${p.isPublished ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"}`}>
                      {p.isPublished ? PROPERTY_UI.PUBLISHED : PROPERTY_UI.DRAFT}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-3">
                      <Link href={propertyEditRoute(p.id)} className="text-blue-600 hover:underline">{PROPERTY_UI.EDIT}</Link>
                      <button onClick={() => onDelete(p.id)} className="text-red-600 hover:underline">{PROPERTY_UI.DELETE}</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}

