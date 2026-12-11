"use client";

import Link from "next/link";
import { useProperties } from "@/src/hooks/property/useProperties";

export default function DashboardPropertiesPage() {
  const { user, isLoading, items, loading, error, onDelete } = useProperties("list");

  if (isLoading || !user) return <main className="mx-auto max-w-7xl px-6 py-16 text-gray-600">Loading...</main>;

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Properties</h1>
          <p className="mt-1 text-gray-600">Manage your property listings.</p>
        </div>
        <Link href="/properties/new" className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700">
          Add Property
        </Link>
      </div>

      {error && <p className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>}

      {loading ? (
        <p className="text-gray-600">Loading properties...</p>
      ) : items.length === 0 ? (
        <div className="rounded-xl bg-white p-10 text-center shadow-sm">
          <p className="text-gray-600">No properties yet.</p>
          <Link href="/properties/new" className="mt-4 inline-block text-blue-600 hover:underline">Create your first property</Link>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b bg-gray-50 text-gray-700">
              <tr>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">City</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((p) => (
                <tr key={p.id} className="border-b last:border-0">
                  <td className="px-4 py-3 font-medium text-gray-900">{p.title}</td>
                  <td className="px-4 py-3 text-gray-600">{p.city || p.location}</td>
                  <td className="px-4 py-3 text-gray-600">{p.propertyType || p.type}</td>
                  <td className="px-4 py-3 text-gray-600">₹{Number(p.price).toLocaleString("en-IN")}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2 py-1 text-xs ${p.isPublished ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"}`}>
                      {p.isPublished ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-3">
                      <Link href={`/properties/${p.id}/edit`} className="text-blue-600 hover:underline">Edit</Link>
                      <button onClick={() => onDelete(p.id)} className="text-red-600 hover:underline">Delete</button>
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
