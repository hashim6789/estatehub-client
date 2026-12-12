import { apiClient } from "@/src/configs";
import { INQUIRY_ENDPOINTS } from "@/src/constants";
import type { PaginatedResponse, PaginationMeta } from "@/src/types/pagination.type";
import type { InquiryListParams, InquiryStatus, OwnerInquiry } from "@/src/types/inquiry.type";
import type { InquiryFormData } from "@/src/validations/inquiry/inquiry.schema";
import { buildQueryString } from "@/src/utils/query.util";

export async function createInquiry(propertyId: string, payload: InquiryFormData): Promise<void> {
  await apiClient<null>(INQUIRY_ENDPOINTS.CREATE, "POST", {
    propertyId,
    ...payload,
  });
}

export async function updateInquiryStatus(id: string, status: InquiryStatus): Promise<OwnerInquiry> {
  const data = await apiClient<{ inquiry: OwnerInquiry }>(INQUIRY_ENDPOINTS.STATUS(id), "PATCH", { status });
  return data.inquiry;
}

export async function listMyInquiries(
  params: InquiryListParams & { page: number; limit: number } = { page: 1, limit: 6 }
): Promise<PaginatedResponse<OwnerInquiry>> {
  const data = await apiClient<{ inquiries: OwnerInquiry[]; pagination?: PaginationMeta }>(
    `${INQUIRY_ENDPOINTS.MINE}${buildQueryString(params)}`,
    "GET"
  );
  return {
    items: data.inquiries ?? [],
    pagination:
      data.pagination ?? {
        page: params.page,
        limit: params.limit,
        total: 0,
        totalPages: 1,
      },
  };
}
