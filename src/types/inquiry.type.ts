export type InquiryStatus = "PENDING" | "CONTACTED" | "CLOSED";

/** Inquiry as seen by the owner of the queried property. */
export type OwnerInquiry = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  message: string;
  status: InquiryStatus;
  createdAt: string;
  property: { id: string; title: string } | null;
};

export type InquiryListParams = {
  page?: number;
  limit?: number;
  propertyId?: string;
  status?: InquiryStatus;
};
