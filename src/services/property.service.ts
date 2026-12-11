import { apiClient } from "@/src/configs";
import { PROPERTY_ENDPOINTS } from "@/src/constants";
import type { Property } from "@/src/types/property.type";
import type { PropertyFormData } from "@/src/validations/property/property.schema";

const normalize = (p: any): Property => ({
  ...p,
  price: typeof p.price === "object" && p.price?.toNumber ? p.price.toNumber() : Number(p.price),
  location: p.location ?? (p.city ? `${p.city}${p.address ? ", " + p.address : ""}` : ""),
  type: p.type ?? p.propertyType,
  image: p.image ?? p.images?.[0]?.url ?? "",
});

function toFormData(data: PropertyFormData, removeImageIds?: string[]) {
  const fd = new FormData();
  const entries: Record<string, unknown> = { ...data };
  delete (entries as any).images;
  Object.entries(entries).forEach(([k, v]) => {
    if (v === undefined || v === null) return;
    fd.append(k, String(v));
  });
  const files = Array.isArray(data.images) ? data.images : data.images ? [data.images as any] : [];
  files.forEach((f: File) => { if (f instanceof File) fd.append("images", f); });
  (removeImageIds ?? []).forEach((id) => fd.append("removeImageIds", id));
  return fd;
}

export async function listProperties(): Promise<Property[]> {
  const data = await apiClient<{ properties: any[] }>(PROPERTY_ENDPOINTS.BASE, "GET");
  return (data.properties ?? []).map(normalize);
}

export async function listMyProperties(): Promise<Property[]> {
  const data = await apiClient<{ properties: any[] }>(PROPERTY_ENDPOINTS.MINE, "GET");
  return (data.properties ?? []).map(normalize);
}

export async function getProperty(id: string): Promise<Property> {
  const data = await apiClient<{ property: any }>(PROPERTY_ENDPOINTS.BY_ID(id), "GET");
  return normalize(data.property);
}

export async function createProperty(payload: PropertyFormData): Promise<Property> {
  const data = await apiClient<{ property: any }>(PROPERTY_ENDPOINTS.BASE, "POST", toFormData(payload));
  return normalize(data.property);
}

export async function updateProperty(id: string, payload: PropertyFormData, removeImageIds?: string[]): Promise<Property> {
  const data = await apiClient<{ property: any }>(PROPERTY_ENDPOINTS.BY_ID(id), "PUT", toFormData(payload, removeImageIds));
  return normalize(data.property);
}

export async function deleteProperty(id: string): Promise<void> {
  await apiClient<null>(PROPERTY_ENDPOINTS.BY_ID(id), "DELETE");
}
