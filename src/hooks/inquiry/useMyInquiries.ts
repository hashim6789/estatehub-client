"use client";

import { useMemo, useState } from "react";
import { usePaginatedList } from "@/src/hooks/usePaginatedList";
import { listMyInquiries, updateInquiryStatus } from "@/src/services/inquiry.service";
import { ApiError, toast } from "@/src/configs";
import { INQUIRY_MESSAGES } from "@/src/constants";
import type { InquiryListParams, InquiryStatus, OwnerInquiry } from "@/src/types/inquiry.type";

const ITEMS_PER_PAGE = 6;

/**
 * All state/logic for the owner's inquiries dashboard: status filter,
 * paginated inquiry list, and status updates (with toasts + reload).
 * Assumes the caller has already ensured the user is authenticated
 * (see the auth guard in `app/dashboard/inquiries/page.tsx`).
 */
export function useMyInquiries() {
  const [status, setStatus] = useState<"" | InquiryStatus>("");

  const query = useMemo<InquiryListParams>(
    () => ({ status: status === "" ? undefined : status }),
    [status]
  );

  const { items, pagination, page, loading, error, reload, goToPage } = usePaginatedList<
    OwnerInquiry,
    InquiryListParams
  >({
    query,
    load: listMyInquiries,
    limit: ITEMS_PER_PAGE,
    errorMessage: INQUIRY_MESSAGES.LOAD_FAILED,
  });

  const setStatusFilter = (value: "" | InquiryStatus) => {
    setStatus(value);
    goToPage(1);
  };

  const handleStatusChange = async (inquiry: OwnerInquiry, nextStatus: InquiryStatus) => {
    try {
      await updateInquiryStatus(inquiry.id, nextStatus);
      toast.success(INQUIRY_MESSAGES.STATUS_UPDATE_SUCCESS);
      reload();
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : INQUIRY_MESSAGES.STATUS_UPDATE_FAILED);
    }
  };

  return {
    status,
    setStatusFilter,
    items,
    pagination,
    page,
    loading,
    error,
    goToPage,
    handleStatusChange,
  };
}
