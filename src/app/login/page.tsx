"use client";

import Link from "next/link";
import { FormBuilder } from "@/src/components/form";
import { useLoginForm } from "@/src/hooks/auth/useLoginForm";
import { loginSchema, type LoginFormData } from "@/src/validations/auth/login.schema";
import { LOGIN_FIELD } from "@/src/constants";

export default function LoginPage() {
  const { serverError, onSubmit } = useLoginForm();

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-2 text-3xl font-bold text-gray-900">Welcome Back</h1>
        <p className="mb-8 text-gray-600">Login to access your account.</p>

        <FormBuilder<LoginFormData>
          schema={loginSchema}
          defaultValues={{ email: "", password: "" }}
          fields={LOGIN_FIELD}
          submitLabel="Login"
          serverError={serverError}
          onSubmit={onSubmit}
        />

        <p className="mt-6 text-center text-sm text-gray-600">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="font-semibold text-blue-600 hover:underline">Register</Link>
        </p>
        <Link href="/" className="mt-5 block text-center text-sm text-gray-500 hover:text-blue-600">Back to Home</Link>
      </div>
    </main>
  );
}
