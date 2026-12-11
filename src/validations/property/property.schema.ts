import { z } from "zod";
import { PROPERTY_VALIDATION } from "@/src/constants";

const fileListSchema = z
  .any()
  .optional()
  .refine(
    (v) => v === undefined || v === null || v === "" || (Array.isArray(v) && v.every((f) => f instanceof File)) || v instanceof File,
    PROPERTY_VALIDATION.INVALID_FILE
  );

export const propertySchema = z.object({
  title: z.string().min(3, PROPERTY_VALIDATION.TITLE_MIN),
  description: z.string().min(10, PROPERTY_VALIDATION.DESCRIPTION_MIN),
  price: z.coerce.number().positive(PROPERTY_VALIDATION.PRICE_POSITIVE),
  city: z.string().min(2, PROPERTY_VALIDATION.CITY_REQUIRED),
  address: z.string().min(5, PROPERTY_VALIDATION.ADDRESS_REQUIRED),
  propertyType: z.enum(["APARTMENT", "HOUSE", "VILLA", "LAND", "COMMERCIAL"]),
  listingType: z.enum(["SALE", "RENT"]),
  bedrooms: z.coerce.number().int().min(0, PROPERTY_VALIDATION.BEDROOMS_MIN),
  bathrooms: z.coerce.number().int().min(0, PROPERTY_VALIDATION.BATHROOMS_MIN),
  area: z.coerce.number().positive(PROPERTY_VALIDATION.AREA_POSITIVE),
  images: fileListSchema,
  isPublished: z.boolean(),
  isFeatured: z.boolean(),
});

export type PropertyFormData = z.infer<typeof propertySchema>;
