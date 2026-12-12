import { z } from "zod";
import { PROPERTY_VALIDATION } from "@/src/constants";

const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;

const toFileArray = (value: unknown): File[] | null => {
  if (value === undefined || value === null || value === "") return [];
  if (Array.isArray(value)) return value.every((f) => f instanceof File) ? value : null;
  if (value instanceof File) return [value];
  return null;
};

const imageFilesSchema = (required: boolean) =>
  z
    .any()
    .optional()
    .superRefine((value, ctx) => {
      const files = toFileArray(value);
      if (files === null) {
        ctx.addIssue({ code: "custom", message: PROPERTY_VALIDATION.INVALID_FILE });
        return;
      }
      if (required && files.length === 0) {
        ctx.addIssue({ code: "custom", message: PROPERTY_VALIDATION.IMAGE_REQUIRED });
        return;
      }
      for (const file of files) {
        if (!file.type.startsWith("image/")) {
          ctx.addIssue({ code: "custom", message: PROPERTY_VALIDATION.IMAGE_ONLY });
        } else if (file.size > MAX_IMAGE_SIZE_BYTES) {
          ctx.addIssue({ code: "custom", message: PROPERTY_VALIDATION.IMAGE_TOO_LARGE });
        }
      }
    });

export const propertySchema = z.object({
  title: z.string().trim().min(3, PROPERTY_VALIDATION.TITLE_MIN),
  description: z.string().trim().min(10, PROPERTY_VALIDATION.DESCRIPTION_MIN),
  price: z.coerce.number().positive(PROPERTY_VALIDATION.PRICE_POSITIVE),
  city: z.string().trim().min(2, PROPERTY_VALIDATION.CITY_REQUIRED),
  address: z.string().trim().min(5, PROPERTY_VALIDATION.ADDRESS_REQUIRED),
  propertyType: z.enum(["APARTMENT", "HOUSE", "VILLA", "LAND", "COMMERCIAL"]),
  listingType: z.enum(["SALE", "RENT"]),
  bedrooms: z.coerce.number().int().min(0, PROPERTY_VALIDATION.BEDROOMS_MIN),
  bathrooms: z.coerce.number().int().min(0, PROPERTY_VALIDATION.BATHROOMS_MIN),
  area: z.coerce.number().positive(PROPERTY_VALIDATION.AREA_POSITIVE),
  images: imageFilesSchema(false),
  isPublished: z.boolean(),
  isFeatured: z.boolean(),
});

/** Create requires at least one image; edit allows none because existing images may remain. */
export const createPropertySchema = propertySchema.extend({
  images: imageFilesSchema(true),
});

export type PropertyFormData = z.infer<typeof propertySchema>;
