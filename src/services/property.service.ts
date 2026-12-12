import { apiClient } from "@/src/configs";
import { PROPERTY_ENDPOINTS } from "@/src/constants";
import type { PaginatedResponse, PaginationMeta } from "@/src/types/pagination.type";
import type { Property, PropertyListParams } from "@/src/types/property.type";
import type { PropertyFormData } from "@/src/validations/property/property.schema";
import { normalizeProperty, propertyToFormData } from "@/src/conversions";
import { buildQueryString } from "@/src/utils/query.util";

export async function listProperties(
  params: PropertyListParams = {}
): Promise<PaginatedResponse<Property>> {
  const data = await apiClient<{ properties: unknown[]; pagination?: PaginationMeta }>(
    `${PROPERTY_ENDPOINTS.BASE}${buildQueryString(params)}`,
    "GET"
  );
  return {
    items: (data.properties ?? []).map(normalizeProperty),
    pagination:
      data.pagination ?? {
        page: params.page ?? 1,
        limit: params.limit ?? 6,
        total: 0,
        totalPages: 1,
      },
  };
}

export async function listFeaturedProperties(limit = 3): Promise<Property[]> {
  const data = await apiClient<{ properties: unknown[] }>(
    `${PROPERTY_ENDPOINTS.FEATURED}${buildQueryString({ limit })}`,
    "GET"
  );
  return (data.properties ?? []).map(normalizeProperty);
}

export async function listMyProperties(
  params: { page: number; limit: number } = { page: 1, limit: 6 }
): Promise<PaginatedResponse<Property>> {
  const data = await apiClient<{ properties: unknown[]; pagination?: PaginationMeta }>(
    `${PROPERTY_ENDPOINTS.MINE}${buildQueryString(params)}`,
    "GET"
  );
  return {
    items: (data.properties ?? []).map(normalizeProperty),
    pagination:
      data.pagination ?? {
        page: params.page,
        limit: params.limit,
        total: data.properties?.length ?? 0,
        totalPages: 1,
      },
  };
}

export async function getSimilarProperties(id: string, limit = 3): Promise<Property[]> {
  const data = await apiClient<{ properties: unknown[] }>(
    `${PROPERTY_ENDPOINTS.SIMILAR(id)}${buildQueryString({ limit })}`,
    "GET"
  );
  return (data.properties ?? []).map(normalizeProperty);
}

export async function getProperty(id: string): Promise<Property> {
  const data = await apiClient<{ property: unknown }>(PROPERTY_ENDPOINTS.BY_ID(id), "GET");
  return normalizeProperty(data.property);
}

export async function createProperty(payload: PropertyFormData): Promise<Property> {
  const data = await apiClient<{ property: unknown }>(PROPERTY_ENDPOINTS.BASE, "POST", propertyToFormData(payload));
  return normalizeProperty(data.property);
}

export async function updateProperty(id: string, payload: PropertyFormData, removeImageIds?: string[]): Promise<Property> {
  const data = await apiClient<{ property: unknown }>(PROPERTY_ENDPOINTS.BY_ID(id), "PUT", propertyToFormData(payload, removeImageIds));
  return normalizeProperty(data.property);
}

export async function deleteProperty(id: string): Promise<void> {
  await apiClient<null>(PROPERTY_ENDPOINTS.BY_ID(id), "DELETE");
}
