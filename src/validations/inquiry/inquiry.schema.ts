import { z } from "zod";
import { INQUIRY_VALIDATION } from "@/src/constants";

export const inquirySchema = z.object({
  name: z.string().trim().min(2, INQUIRY_VALIDATION.NAME_MIN),
  email: z
    .string()
    .trim()
    .min(1, INQUIRY_VALIDATION.EMAIL_REQUIRED)
    .email(INQUIRY_VALIDATION.EMAIL_INVALID),
  message: z
    .string()
    .trim()
    .min(10, INQUIRY_VALIDATION.MESSAGE_MIN)
    .max(2000, INQUIRY_VALIDATION.MESSAGE_MAX),
});

export type InquiryFormData = z.infer<typeof inquirySchema>;
