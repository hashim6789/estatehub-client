"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/src/providers/AuthProvider";
import { Loader } from "@/src/components/ui";
import { AUTH_UI, INQUIRY_UI, ROUTES, SHARED_UI } from "@/src/constants";

export default function DashboardPage() {
  const router = useRouter();
  const { user, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && !user) router.replace(ROUTES.LOGIN);
  }, [isLoading, user, router]);

  if (isLoading || !user) {
    return (
      <main className="mx-auto max-w-7xl px-6 py-16">
        <Loader text={SHARED_UI.LOADING} />
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-16">
      <h1 className="text-3xl font-bold text-gray-900">{AUTH_UI.DASHBOARD_TITLE}</h1>
      <p className="mt-4 text-gray-600">{AUTH_UI.DASHBOARD_WELCOME_PREFIX} {user.name}. {AUTH_UI.DASHBOARD_WELCOME_MIDDLE} {user.role.toLowerCase()}.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border bg-white p-6">
          <p className="text-sm text-gray-500">{AUTH_UI.DASHBOARD_EMAIL}</p>
          <p className="font-medium text-gray-900">{user.email}</p>
        </div>
        <Link href={ROUTES.DASHBOARD_PROPERTIES} className="rounded-xl border bg-white p-6 transition hover:shadow-md">
          <p className="text-sm text-gray-500">{AUTH_UI.DASHBOARD_PROPERTIES}</p>
          <p className="font-medium text-blue-600">{AUTH_UI.DASHBOARD_MANAGE_LISTINGS}</p>
        </Link>
        <Link href={ROUTES.DASHBOARD_INQUIRIES} className="rounded-xl border bg-white p-6 transition hover:shadow-md">
          <p className="text-sm text-gray-500">{INQUIRY_UI.DASHBOARD_TITLE}</p>
          <p className="font-medium text-blue-600">{INQUIRY_UI.DASHBOARD_SUBTITLE}</p>
        </Link>
      </div>
    </main>
  );
}
