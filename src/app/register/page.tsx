"use client";

import Link from "next/link";
import { FormBuilder } from "@/src/components/form";
import { useRegisterForm } from "@/src/hooks/auth/useRegisterForm";
import { registerSchema, type RegisterFormData } from "@/src/validations/auth/register.schema";
import { REGISTER_FIELD } from "@/src/constants";

export default function RegisterPage() {
  const { serverError, onSubmit } = useRegisterForm();

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-2 text-3xl font-bold text-gray-900">Create Account</h1>
        <p className="mb-8 text-gray-600">Register to get started.</p>

        <FormBuilder<RegisterFormData>
          schema={registerSchema}
          defaultValues={{ name: "", email: "", password: "", confirmPassword: "" }}
          fields={REGISTER_FIELD}
          submitLabel="Create Account"
          serverError={serverError}
          onSubmit={onSubmit}
        />

        <p className="mt-6 text-center text-sm text-gray-600">
          Already have an account? <Link href="/login" className="font-semibold text-blue-600">Login</Link>
        </p>
        <Link href="/" className="mt-5 block text-center text-sm text-gray-500 hover:text-blue-600">Back to Home</Link>
      </div>
    </main>
  );
}
