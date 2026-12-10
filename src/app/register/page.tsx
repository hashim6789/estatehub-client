
"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useRegisterForm } from "@/src/hooks/auth/useRegisterForm";
import { useAuth } from "@/src/providers/AuthProvider";

export default function RegisterPage() {
  const router = useRouter();
  const { user, isLoading } = useAuth();
  const {
    register,
    onSubmit,
    serverError,
    formState: { errors, isSubmitting },
  } = useRegisterForm();

  useEffect(() => {
    if (!isLoading && user) router.replace("/dashboard");
  }, [isLoading, user, router]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-2 text-3xl font-bold text-gray-900">Create Account</h1>
        <p className="mb-8 text-gray-600">Register to get started.</p>

        {serverError && (
          <p className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">{serverError}</p>
        )}

        <form onSubmit={onSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium">Full Name</label>
            <input {...register("name")} type="text" placeholder="Enter your name" className="w-full rounded-lg border border-gray-300 px-4 py-3" />
            {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Email Address</label>
            <input {...register("email")} type="email" placeholder="Enter your email" className="w-full rounded-lg border border-gray-300 px-4 py-3" />
            {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Password</label>
            <input {...register("password")} type="password" placeholder="Enter your password" className="w-full rounded-lg border border-gray-300 px-4 py-3" />
            {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password.message}</p>}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Confirm Password</label>
            <input {...register("confirmPassword")} type="password" placeholder="Confirm your password" className="w-full rounded-lg border border-gray-300 px-4 py-3" />
            {errors.confirmPassword && <p className="mt-1 text-sm text-red-500">{errors.confirmPassword.message}</p>}
          </div>

          <button type="submit" disabled={isSubmitting} className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50">
            {isSubmitting ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Already have an account? <Link href="/login" className="font-semibold text-blue-600">Login</Link>
        </p>

        <Link href="/" className="mt-5 block text-center text-sm text-gray-500 hover:text-blue-600">Back to Home</Link>
      </div>
    </main>
  );
}
