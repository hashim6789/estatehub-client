import type { InquiryStatus } from "@/src/types/inquiry.type";

/** Allowed status transitions, in order: PENDING -> CONTACTED | CLOSED, CONTACTED -> CLOSED, CLOSED is terminal. Mirrors the backend rule. */
export const inquiryStatusTransitions: Record<InquiryStatus, InquiryStatus[]> = {
  PENDING: ["CONTACTED", "CLOSED"],
  CONTACTED: ["CLOSED"],
  CLOSED: [],
};

export const inquiryStatusOptions: { label: string; value: "" | InquiryStatus }[] = [
  { label: "All statuses", value: "" },
  { label: "Pending", value: "PENDING" },
  { label: "Contacted", value: "CONTACTED" },
  { label: "Closed", value: "CLOSED" },
];

export const INQUIRY_UI = {
  DASHBOARD_TITLE: "My Inquiries",
  DASHBOARD_SUBTITLE: "Inquiries received on your properties.",
  NO_INQUIRIES: "No inquiries yet.",
  NO_INQUIRIES_HINT: "When someone contacts you about a property, it will appear here.",
  LOADING_INQUIRIES: "Loading inquiries...",
  TABLE_NAME: "Name",
  TABLE_CONTACT: "Contact",
  TABLE_PROPERTY: "Property",
  TABLE_MESSAGE: "Message",
  TABLE_STATUS: "Status",
  TABLE_DATE: "Date",
  FILTER_STATUS: "Status",
  UPDATE_STATUS: "Update status",
} as const;

export const INQUIRY_MESSAGES = {
  LOAD_FAILED: "Failed to load inquiries",
  STATUS_UPDATE_SUCCESS: "Inquiry status updated successfully.",
  STATUS_UPDATE_FAILED: "Failed to update inquiry status",
} as const;
