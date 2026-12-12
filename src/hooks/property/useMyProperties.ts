"use client";

import { usePaginatedList } from "@/src/hooks/usePaginatedList";
import { deleteProperty, listMyProperties } from "@/src/services/property.service";
import { ApiError, toast } from "@/src/configs";
import { PROPERTY_MESSAGES } from "@/src/constants";
import type { Property } from "@/src/types/property.type";

const ITEMS_PER_PAGE = 6;

/**
 * Paginated "my properties" list for the owner dashboard, including the
 * confirmed delete flow. Assumes the caller has already ensured the user
 * is authenticated (see the auth guard in `app/dashboard/properties/page.tsx`).
 */
export function useMyProperties() {
  const { items, pagination, page, loading, error, reload, goToPage } = usePaginatedList<
    Property,
    Record<string, never>
  >({
    query: {},
    load: listMyProperties,
    limit: ITEMS_PER_PAGE,
    errorMessage: PROPERTY_MESSAGES.LOAD_FAILED,
  });

  const onDelete = async (propertyId: string) => {
    const confirmed = await toast.confirm({
      title: PROPERTY_MESSAGES.DELETE_CONFIRM,
      text: PROPERTY_MESSAGES.DELETE_CONFIRM_TEXT,
      confirmButtonText: PROPERTY_MESSAGES.DELETE_CONFIRM_BUTTON,
      cancelButtonText: PROPERTY_MESSAGES.CANCEL_BUTTON,
      danger: true,
    });
    if (!confirmed) return;

    try {
      await deleteProperty(propertyId);
      toast.success(PROPERTY_MESSAGES.DELETE_SUCCESS);
      reload();
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : PROPERTY_MESSAGES.DELETE_FAILED);
    }
  };

  return { items, pagination, page, loading, error, reload, goToPage, onDelete };
}
