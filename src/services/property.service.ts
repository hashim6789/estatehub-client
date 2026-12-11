import { apiClient } from "@/src/configs";
import { PROPERTY_ENDPOINTS } from "@/src/constants";
import type { Property } from "@/src/types/property.type";
import type { PropertyFormData } from "@/src/validations/property/property.schema";
import { normalizeProperty, propertyToFormData } from "@/src/conversions";

export async function listProperties(): Promise<Property[]> {
  const data = await apiClient<{ properties: any[] }>(PROPERTY_ENDPOINTS.BASE, "GET");
  return (data.properties ?? []).map(normalizeProperty);
}

export async function listMyProperties(): Promise<Property[]> {
  const data = await apiClient<{ properties: any[] }>(PROPERTY_ENDPOINTS.MINE, "GET");
  return (data.properties ?? []).map(normalizeProperty);
}

export async function getProperty(id: string): Promise<Property> {
  const data = await apiClient<{ property: any }>(PROPERTY_ENDPOINTS.BY_ID(id), "GET");
  return normalizeProperty(data.property);
}

export async function createProperty(payload: PropertyFormData): Promise<Property> {
  const data = await apiClient<{ property: any }>(PROPERTY_ENDPOINTS.BASE, "POST", propertyToFormData(payload));
  return normalizeProperty(data.property);
}

export async function updateProperty(id: string, payload: PropertyFormData, removeImageIds?: string[]): Promise<Property> {
  const data = await apiClient<{ property: any }>(PROPERTY_ENDPOINTS.BY_ID(id), "PUT", propertyToFormData(payload, removeImageIds));
  return normalizeProperty(data.property);
}

export async function deleteProperty(id: string): Promise<void> {
  await apiClient<null>(PROPERTY_ENDPOINTS.BY_ID(id), "DELETE");
}
