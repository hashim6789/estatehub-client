"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/src/providers/AuthProvider";
import { useMyInquiries } from "@/src/hooks/inquiry/useMyInquiries";
import { ErrorState, Loader, Pagination } from "@/src/components/ui";
import InquiryCard from "@/src/components/inquiries/InquiryCard";
import { INQUIRY_UI, inquiryStatusOptions, ROUTES, SHARED_UI } from "@/src/constants";
import type { InquiryStatus } from "@/src/types/inquiry.type";

export default function DashboardInquiriesPage() {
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

  return <InquiriesContent />;
}

function InquiriesContent() {
  const { status, setStatusFilter, items, pagination, page, loading, error, reload, goToPage, handleStatusChange } =
    useMyInquiries();

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">{INQUIRY_UI.DASHBOARD_TITLE}</h1>
        <p className="mt-1 text-gray-600">{INQUIRY_UI.DASHBOARD_SUBTITLE}</p>
      </div>

      <div className="mb-6 flex items-center gap-3">
        <label htmlFor="inquiry-status" className="text-sm font-medium text-gray-700">
          {INQUIRY_UI.FILTER_STATUS}
        </label>
        <select
          id="inquiry-status"
          value={status}
          onChange={(e) => setStatusFilter(e.target.value as "" | InquiryStatus)}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
        >
          {inquiryStatusOptions.map((option) => (
            <option key={option.value || "all"} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : loading ? (
        <Loader text={INQUIRY_UI.LOADING_INQUIRIES} />
      ) : items.length === 0 ? (
        <div className="rounded-xl bg-white p-10 text-center shadow-sm">
          <p className="text-gray-600">{INQUIRY_UI.NO_INQUIRIES}</p>
          <p className="mt-1 text-sm text-gray-500">{INQUIRY_UI.NO_INQUIRIES_HINT}</p>
        </div>
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((inquiry) => (
              <InquiryCard key={inquiry.id} inquiry={inquiry} onStatusChange={handleStatusChange} />
            ))}
          </div>

          <Pagination page={page} totalPages={pagination.totalPages} onPageChange={goToPage} />
        </>
      )}
    </main>
  );
}
