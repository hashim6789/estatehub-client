"use client";

import Link from "next/link";
import { FormBuilder } from "@/src/components/form";
import { useLoginForm } from "@/src/hooks/auth/useLoginForm";
import { loginSchema, type LoginFormData } from "@/src/validations/auth/login.schema";
import { LOGIN_FIELD, AUTH_UI, ROUTES, SHARED_UI } from "@/src/constants";

export default function LoginPage() {
  const { serverError, onSubmit } = useLoginForm();

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-2 text-3xl font-bold text-gray-900">{AUTH_UI.LOGIN_TITLE}</h1>
        <p className="mb-8 text-gray-600">{AUTH_UI.LOGIN_SUBTITLE}</p>

        <FormBuilder<LoginFormData>
          schema={loginSchema}
          defaultValues={{ email: "", password: "" }}
          fields={LOGIN_FIELD}
          submitLabel={AUTH_UI.LOGIN_SUBMIT}
          serverError={serverError}
          onSubmit={onSubmit}
        />

        <p className="mt-6 text-center text-sm text-gray-600">
          {AUTH_UI.LOGIN_FOOTER}{" "}
          <Link href={ROUTES.REGISTER} className="font-semibold text-blue-600 hover:underline">{AUTH_UI.LOGIN_FOOTER_LINK}</Link>
        </p>
        <Link href={ROUTES.HOME} className="mt-5 block text-center text-sm text-gray-500 hover:text-blue-600">{SHARED_UI.BACK_TO_HOME}</Link>
      </div>
    </main>
  );
}
