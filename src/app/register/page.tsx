"use client";

import Link from "next/link";
import { FormBuilder } from "@/src/components/form";
import { useRegisterForm } from "@/src/hooks/auth/useRegisterForm";
import { registerSchema, type RegisterFormData } from "@/src/validations/auth/register.schema";
import { REGISTER_FIELD, AUTH_UI, ROUTES, SHARED_UI } from "@/src/constants";

export default function RegisterPage() {
  const { serverError, onSubmit } = useRegisterForm();

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-2 text-3xl font-bold text-gray-900">{AUTH_UI.REGISTER_TITLE}</h1>
        <p className="mb-8 text-gray-600">{AUTH_UI.REGISTER_SUBTITLE}</p>

        <FormBuilder<RegisterFormData>
          schema={registerSchema}
          defaultValues={{ name: "", email: "", password: "", confirmPassword: "" }}
          fields={REGISTER_FIELD}
          submitLabel={AUTH_UI.REGISTER_SUBMIT}
          serverError={serverError}
          onSubmit={onSubmit}
        />

        <p className="mt-6 text-center text-sm text-gray-600">
          {AUTH_UI.REGISTER_FOOTER} <Link href={ROUTES.LOGIN} className="font-semibold text-blue-600">{AUTH_UI.REGISTER_FOOTER_LINK}</Link>
        </p>
        <Link href={ROUTES.HOME} className="mt-5 block text-center text-sm text-gray-500 hover:text-blue-600">{SHARED_UI.BACK_TO_HOME}</Link>
      </div>
    </main>
  );
}
