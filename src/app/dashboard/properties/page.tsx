"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/src/providers/AuthProvider";
import { useMyProperties } from "@/src/hooks/property/useMyProperties";
import { ErrorState, Loader, Pagination } from "@/src/components/ui";
import DashboardPropertyCard from "@/src/components/properties/DashboardPropertyCard";
import { PROPERTY_UI, ROUTES, SHARED_UI } from "@/src/constants";

export default function DashboardPropertiesPage() {
  const router = useRouter();
  const { user, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && !user) router.replace(ROUTES.LOGIN);
  }, [isLoading, user, router]);

  if (isLoading || !user) {
    return (
      <main className="mx-auto max-w-7xl px-6 py-16">
        <Loader text={SHARED_UI.LOADING} />
      </main>
    );
  }

  return <MyPropertiesContent />;
}

function MyPropertiesContent() {
  const { items, pagination, page, loading, error, reload, goToPage, onDelete } = useMyProperties();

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

      {error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : loading ? (
        <Loader text={PROPERTY_UI.LOADING_PROPERTIES} />
      ) : items.length === 0 ? (
        <div className="rounded-xl bg-white p-10 text-center shadow-sm">
          <p className="text-gray-600">{PROPERTY_UI.NO_PROPERTIES}</p>
          <Link href={ROUTES.PROPERTIES_NEW} className="mt-4 inline-block text-blue-600 hover:underline">{PROPERTY_UI.CREATE_FIRST}</Link>
        </div>
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((property) => (
              <DashboardPropertyCard key={property.id} property={property} onDelete={onDelete} />
            ))}
          </div>

          <Pagination page={page} totalPages={pagination.totalPages} onPageChange={goToPage} />
        </>
      )}
    </main>
  );
}
