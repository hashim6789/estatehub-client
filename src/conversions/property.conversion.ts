import { Property } from "../types/property.type";
import { PropertyFormData } from "../validations/property/property.schema";

export const normalizeProperty = (p: any): Property => {
  const images = Array.isArray(p.images) ? p.images : [];
  return {
    ...p,
    price: typeof p.price === "object" && p.price?.toNumber ? p.price.toNumber() : Number(p.price),
    location: p.location ?? (p.city ? `${p.city}${p.address ? ", " + p.address : ""}` : ""),
    type: p.type ?? p.propertyType,
    images,
    image: p.image ?? images[0]?.url ?? "",
  };
};

export function propertyToFormData(data: PropertyFormData, removeImageIds?: string[]) {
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
