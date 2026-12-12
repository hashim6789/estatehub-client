import { useState } from "react";
import Link from "next/link";
import { INQUIRY_UI, SHARED_UI, inquiryStatusOptions, inquiryStatusTransitions, propertyRoute } from "@/src/constants";
import type { InquiryStatus, OwnerInquiry } from "@/src/types/inquiry.type";

const statusBadgeClass: Record<InquiryStatus, string> = {
  PENDING: "bg-yellow-100 text-yellow-700",
  CONTACTED: "bg-blue-100 text-blue-700",
  CLOSED: "bg-gray-100 text-gray-600",
};

type InquiryCardProps = {
  inquiry: OwnerInquiry;
  onStatusChange: (inquiry: OwnerInquiry, status: InquiryStatus) => Promise<void>;
};

export default function InquiryCard({ inquiry, onStatusChange }: InquiryCardProps) {
  const [saving, setSaving] = useState(false);

  const allowedNextStatuses = inquiryStatusTransitions[inquiry.status];
  const statusLabel = (status: InquiryStatus) =>
    inquiryStatusOptions.find((option) => option.value === status)?.label ?? status;

  const handleStatusChange = async (status: InquiryStatus) => {
    if (status === inquiry.status) return;
    setSaving(true);
    try {
      await onStatusChange(inquiry, status);
    } finally {
      setSaving(false);
    }
  };

  return (
    <article className="flex flex-col rounded-xl border bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-semibold text-gray-900">{inquiry.name}</h3>
        {allowedNextStatuses.length === 0 ? (
          <span className={`shrink-0 rounded-full px-2 py-1 text-xs font-medium ${statusBadgeClass[inquiry.status]}`}>
            {statusLabel(inquiry.status)}
          </span>
        ) : (
          <select
            aria-label={INQUIRY_UI.UPDATE_STATUS}
            disabled={saving}
            value={inquiry.status}
            onChange={(e) => void handleStatusChange(e.target.value as InquiryStatus)}
            className={`shrink-0 cursor-pointer rounded-full border-0 px-2 py-1 text-xs font-medium disabled:cursor-wait disabled:opacity-60 ${statusBadgeClass[inquiry.status]}`}
          >
            <option value={inquiry.status} disabled>
              {statusLabel(inquiry.status)}
            </option>
            {allowedNextStatuses.map((status) => (
              <option key={status} value={status}>
                {statusLabel(status)}
              </option>
            ))}
          </select>
        )}
      </div>

      <p className="mt-2 text-sm text-gray-600">
        {inquiry.property ? (
          <Link href={propertyRoute(inquiry.property.id)} className="text-blue-600 hover:underline">
            {inquiry.property.title}
          </Link>
        ) : (
          SHARED_UI.EMPTY_VALUE
        )}
      </p>

      <p className="mt-3 flex-1 text-sm text-gray-600">{inquiry.message}</p>

      <div className="mt-4 flex flex-wrap items-end justify-between gap-3 border-t pt-4 text-sm">
        <div className="text-gray-600">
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
        </div>
        <span className="text-gray-500">{new Date(inquiry.createdAt).toLocaleDateString("en-IN")}</span>
      </div>
    </article>
  );
}
