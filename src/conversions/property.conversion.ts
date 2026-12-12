import type { Property } from "../types/property.type";
import type { PropertyFormData } from "../validations/property/property.schema";

const toFinitePrice = (value: unknown): number => {
  if (typeof value === "object" && value !== null && "toNumber" in value) {
    const toNumber = (value as { toNumber?: unknown }).toNumber;
    if (typeof toNumber === "function") {
      return Number((toNumber as () => unknown).call(value));
    }
  }
  return Number(value);
};

/** Normalize a raw API property into the frontend `Property` shape. */
export const normalizeProperty = (raw: unknown): Property => {
  const p = (raw ?? {}) as Property;
  const images = Array.isArray(p.images) ? p.images : [];
  return {
    ...p,
    price: toFinitePrice(p.price),
    location: p.location ?? (p.city ? `${p.city}${p.address ? `, ${p.address}` : ""}` : ""),
    type: p.type ?? p.propertyType,
    images,
    image: p.image ?? images[0]?.url ?? "",
  };
};

export function propertyToFormData(data: PropertyFormData, removeImageIds?: string[]) {
  const fd = new FormData();
  const { images, ...entries } = data;
  Object.entries(entries).forEach(([k, v]) => {
    if (v === undefined || v === null) return;
    fd.append(k, String(v));
  });
  const files: File[] = Array.isArray(images)
    ? images.filter((f): f is File => f instanceof File)
    : images instanceof File
      ? [images]
      : [];
  files.forEach((f) => fd.append("images", f));
  (removeImageIds ?? []).forEach((id) => fd.append("removeImageIds", id));
  return fd;
}
