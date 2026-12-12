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

// Cleared number inputs arrive as NaN (valueAsNumber); map them to -1 so
// the configured positive/min messages below are shown instead of zod's raw NaN error.
const invalidWhenEmpty = (value: unknown) =>
  value === "" || value === null || value === undefined || (typeof value === "number" && Number.isNaN(value)) ? -1 : value;

export const propertySchema = z.object({
  title: z.string().trim().min(3, PROPERTY_VALIDATION.TITLE_MIN).max(100, PROPERTY_VALIDATION.TITLE_MAX),
  description: z.string().trim().min(10, PROPERTY_VALIDATION.DESCRIPTION_MIN).max(5000, PROPERTY_VALIDATION.DESCRIPTION_MAX),
  price: z.preprocess(invalidWhenEmpty, z.coerce.number().positive(PROPERTY_VALIDATION.PRICE_POSITIVE).max(9999999999.99, PROPERTY_VALIDATION.PRICE_MAX)),
  city: z.string().trim().min(2, PROPERTY_VALIDATION.CITY_REQUIRED).max(100, PROPERTY_VALIDATION.CITY_MAX),
  address: z.string().trim().min(5, PROPERTY_VALIDATION.ADDRESS_REQUIRED).max(500, PROPERTY_VALIDATION.ADDRESS_MAX),
  propertyType: z.enum(["APARTMENT", "HOUSE", "VILLA", "LAND", "COMMERCIAL"]),
  listingType: z.enum(["SALE", "RENT"]),
  bedrooms: z.preprocess(invalidWhenEmpty, z.coerce.number().int().min(0, PROPERTY_VALIDATION.BEDROOMS_MIN).max(100, PROPERTY_VALIDATION.BEDROOMS_MAX)),
  bathrooms: z.preprocess(invalidWhenEmpty, z.coerce.number().int().min(0, PROPERTY_VALIDATION.BATHROOMS_MIN).max(100, PROPERTY_VALIDATION.BATHROOMS_MAX)),
  area: z.preprocess(invalidWhenEmpty, z.coerce.number().positive(PROPERTY_VALIDATION.AREA_POSITIVE).max(1000000, PROPERTY_VALIDATION.AREA_MAX)),
  images: imageFilesSchema(false),
  isPublished: z.boolean(),
  isFeatured: z.boolean(),
});

/** Create requires at least one image; edit allows none because existing images may remain. */
export const createPropertySchema = propertySchema.extend({
  images: imageFilesSchema(true),
});

export type PropertyFormData = z.infer<typeof propertySchema>;
