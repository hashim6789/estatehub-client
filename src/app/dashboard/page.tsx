"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/src/providers/AuthProvider";

export default function DashboardPage() {
  const router = useRouter();
  const { user, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && !user) router.replace("/login");
  }, [isLoading, user, router]);

  if (isLoading || !user) {
    return <main className="mx-auto max-w-7xl px-6 py-16 text-gray-600">Loading...</main>;
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-16">
      <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
      <p className="mt-4 text-gray-600">Welcome, {user.name}. You are logged in as {user.role.toLowerCase()}.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border bg-white p-6">
          <p className="text-sm text-gray-500">Email</p>
          <p className="font-medium text-gray-900">{user.email}</p>
        </div>
        <Link href="/dashboard/properties" className="rounded-xl border bg-white p-6 transition hover:shadow-md">
          <p className="text-sm text-gray-500">Properties</p>
          <p className="font-medium text-blue-600">Manage your listings →</p>
        </Link>
      </div>
    </main>
  );
}
