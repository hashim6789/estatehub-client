"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/src/providers/AuthProvider";
import { usePaginatedList } from "@/src/hooks/usePaginatedList";
import { listMyInquiries } from "@/src/services/inquiry.service";
import { ErrorState, Loader, Pagination } from "@/src/components/ui";
import { INQUIRY_MESSAGES, INQUIRY_UI, inquiryStatusOptions, propertyRoute, ROUTES, SHARED_UI } from "@/src/constants";
import type { InquiryListParams, InquiryStatus, OwnerInquiry } from "@/src/types/inquiry.type";

const ITEMS_PER_PAGE = 6;

const statusBadgeClass: Record<InquiryStatus, string> = {
  PENDING: "bg-yellow-100 text-yellow-700",
  CONTACTED: "bg-blue-100 text-blue-700",
  CLOSED: "bg-gray-100 text-gray-600",
};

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
  const [status, setStatus] = useState<"" | InquiryStatus>("");

  const query = useMemo<InquiryListParams>(
    () => ({ status: status === "" ? undefined : status }),
    [status]
  );

  const { items, pagination, page, loading, error, goToPage } = usePaginatedList<
    OwnerInquiry,
    InquiryListParams
  >({
    query,
    load: listMyInquiries,
    limit: ITEMS_PER_PAGE,
    errorMessage: INQUIRY_MESSAGES.LOAD_FAILED,
  });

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
          onChange={(e) => {
            setStatus(e.target.value as "" | InquiryStatus);
            goToPage(1);
          }}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
        >
          {inquiryStatusOptions.map((option) => (
            <option key={option.value || "all"} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {error && <ErrorState message={error} className="mb-4" />}

      {loading ? (
        <Loader text={INQUIRY_UI.LOADING_INQUIRIES} />
      ) : items.length === 0 ? (
        <div className="rounded-xl bg-white p-10 text-center shadow-sm">
          <p className="text-gray-600">{INQUIRY_UI.NO_INQUIRIES}</p>
          <p className="mt-1 text-sm text-gray-500">{INQUIRY_UI.NO_INQUIRIES_HINT}</p>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
            <table className="min-w-full text-left text-sm">
              <thead className="border-b bg-gray-50 text-gray-700">
                <tr>
                  <th className="px-4 py-3">{INQUIRY_UI.TABLE_NAME}</th>
                  <th className="px-4 py-3">{INQUIRY_UI.TABLE_CONTACT}</th>
                  <th className="px-4 py-3">{INQUIRY_UI.TABLE_PROPERTY}</th>
                  <th className="px-4 py-3">{INQUIRY_UI.TABLE_MESSAGE}</th>
                  <th className="px-4 py-3">{INQUIRY_UI.TABLE_STATUS}</th>
                  <th className="px-4 py-3">{INQUIRY_UI.TABLE_DATE}</th>
                </tr>
              </thead>
              <tbody>
                {items.map((inquiry) => (
                  <tr key={inquiry.id} className="border-b last:border-0 align-top">
                    <td className="px-4 py-3 font-medium text-gray-900">{inquiry.name}</td>
                    <td className="px-4 py-3 text-gray-600">
                      <a href={`mailto:${inquiry.email}`} className="text-blue-600 hover:underline">
                        {inquiry.email}
                      </a>
                      {inquiry.phone && (
                        <div>
                          <a href={`tel:${inquiry.phone}`} className="text-blue-600 hover:underline">
                            {inquiry.phone}
                          </a>
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      {inquiry.property ? (
                        <Link href={propertyRoute(inquiry.property.id)} className="text-blue-600 hover:underline">
                          {inquiry.property.title}
                        </Link>
                      ) : (
                        SHARED_UI.EMPTY_VALUE
                      )}
                    </td>
                    <td className="max-w-xs px-4 py-3 text-gray-600">{inquiry.message}</td>
                    <td className="px-4 py-3">
                      <span className={`rounded-full px-2 py-1 text-xs ${statusBadgeClass[inquiry.status]}`}>
                        {inquiry.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      {new Date(inquiry.createdAt).toLocaleDateString("en-IN")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Pagination page={page} totalPages={pagination.totalPages} onPageChange={goToPage} />
        </>
      )}
    </main>
  );
}
