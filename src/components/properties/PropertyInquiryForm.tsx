"use client";

import { useState } from "react";
import { FormBuilder } from "@/src/components/form";
import { ApiError, toast } from "@/src/configs";
import {
  inquiryDefaultValues,
  inquiryFormFields,
  PROPERTY_MESSAGES,
  PROPERTY_UI,
} from "@/src/constants";
import { createInquiry } from "@/src/services/inquiry.service";
import { inquirySchema, type InquiryFormData } from "@/src/validations/inquiry/inquiry.schema";

export default function PropertyInquiryForm({ propertyId }: { propertyId: string }) {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const onSubmit = async (data: InquiryFormData) => {
    setServerError(null);

    try {
      await createInquiry(propertyId, data);
      setSubmitted(true);
      toast.success(PROPERTY_UI.INQUIRY_SUCCESS);
    } catch (err) {
      setServerError(err instanceof ApiError ? err.message : PROPERTY_MESSAGES.INQUIRY_FAILED);
    }
  };

  return (
    <>
      <h2 className="mb-4 text-xl font-semibold">{PROPERTY_UI.SEND_INQUIRY}</h2>
      {submitted ? (
        <p className="rounded-lg bg-green-50 p-4 text-green-700">{PROPERTY_UI.INQUIRY_SUCCESS}</p>
      ) : (
        <FormBuilder<InquiryFormData>
          schema={inquirySchema}
          defaultValues={inquiryDefaultValues}
          fields={inquiryFormFields}
          submitLabel={PROPERTY_UI.SUBMIT_INQUIRY}
          serverError={serverError}
          onSubmit={onSubmit}
        />
      )}
    </>
  );
}
