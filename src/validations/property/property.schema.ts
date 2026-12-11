import { z } from "zod";

const fileListSchema = z
  .any()
  .optional()
  .refine(
    (v) => v === undefined || v === null || v === "" || (Array.isArray(v) && v.every((f) => f instanceof File)) || v instanceof File,
    "Invalid file"
  );

export const propertySchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  price: z.coerce.number().positive("Price must be greater than 0"),
  city: z.string().min(2, "City is required"),
  address: z.string().min(5, "Address is required"),
  propertyType: z.enum(["APARTMENT", "HOUSE", "VILLA", "LAND", "COMMERCIAL"]),
  listingType: z.enum(["SALE", "RENT"]),
  bedrooms: z.coerce.number().int().min(0, "Bedrooms cannot be negative"),
  bathrooms: z.coerce.number().int().min(0, "Bathrooms cannot be negative"),
  area: z.coerce.number().positive("Area must be greater than 0"),
  images: fileListSchema,
  isPublished: z.boolean(),
});

export type PropertyFormData = z.infer<typeof propertySchema>;
