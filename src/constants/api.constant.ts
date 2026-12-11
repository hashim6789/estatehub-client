export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export const PROPERTY_ENDPOINTS = {
  BASE: "/properties",
  FEATURED: "/properties/featured",
  BY_ID: (id: string) => `/properties/${id}`,
  SIMILAR: (id: string) => `/properties/${id}/similar`,
  MINE: "/properties/mine",
} as const;

export const INQUIRY_ENDPOINTS = {
  CREATE: "/inquiries",
  MINE: "/inquiries/mine",
  STATUS: (id: string) => `/inquiries/${id}/status`,
} as const;
