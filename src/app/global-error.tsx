"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ERROR_PAGE_UI, ROUTES, SHARED_UI } from "@/src/constants";
import "./globals.css";

export default function GlobalError({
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
    <html lang="en">
      <head>
        <title>{`${ERROR_PAGE_UI.SERVER_ERROR_CODE} — ${SHARED_UI.SOMETHING_WENT_WRONG}`}</title>
      </head>
      <body className="min-h-screen bg-gray-50">
        <main className="mx-auto flex min-h-screen w-full max-w-2xl items-center justify-center px-4 py-16">
          <div className="w-full text-center">
            <p className="text-7xl font-bold text-gray-300">{ERROR_PAGE_UI.SERVER_ERROR_CODE}</p>
            <div className="mt-6 rounded-xl border border-red-100 bg-red-50 p-6 text-center">
              <h1 className="text-lg font-semibold text-red-700">{SHARED_UI.SOMETHING_WENT_WRONG}</h1>
              <p className="mt-1 text-sm text-red-600">{ERROR_PAGE_UI.SERVER_ERROR_MESSAGE}</p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => retry()}
                  className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
                >
                  {SHARED_UI.TRY_AGAIN}
                </button>
                <Link href={ROUTES.HOME} className="text-sm font-medium text-blue-600 hover:underline">
                  {SHARED_UI.BACK_TO_HOME}
                </Link>
              </div>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
