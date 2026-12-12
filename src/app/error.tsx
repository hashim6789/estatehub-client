"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ErrorState } from "@/src/components/ui";
import { ERROR_PAGE_UI, ROUTES, SHARED_UI } from "@/src/constants";

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex min-h-[60vh] w-full max-w-2xl items-center justify-center px-4 py-16">
      <div className="w-full text-center">
        <p className="text-7xl font-bold text-gray-300">{ERROR_PAGE_UI.SERVER_ERROR_CODE}</p>
        <ErrorState
          title={SHARED_UI.SOMETHING_WENT_WRONG}
          message={ERROR_PAGE_UI.SERVER_ERROR_MESSAGE}
          onRetry={retry}
          className="mt-6"
        >
          <Link href={ROUTES.HOME} className="text-sm font-medium text-blue-600 hover:underline">
            {SHARED_UI.BACK_TO_HOME}
          </Link>
        </ErrorState>
      </div>
    </main>
  );
}
