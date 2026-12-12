import Link from "next/link";
import { ErrorState } from "@/src/components/ui";
import { ERROR_PAGE_UI, ROUTES, SHARED_UI } from "@/src/constants";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] w-full max-w-2xl items-center justify-center px-4 py-16">
      <div className="w-full text-center">
        <p className="text-7xl font-bold text-gray-300">{ERROR_PAGE_UI.NOT_FOUND_CODE}</p>
        <ErrorState title={ERROR_PAGE_UI.NOT_FOUND_TITLE} message={ERROR_PAGE_UI.NOT_FOUND_MESSAGE} className="mt-6">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href={ROUTES.HOME}
              className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              {SHARED_UI.BACK_TO_HOME}
            </Link>
            <Link
              href={ROUTES.PROPERTIES}
              className="rounded-lg border border-gray-300 bg-white px-5 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
            >
              {ERROR_PAGE_UI.BROWSE_PROPERTIES}
            </Link>
          </div>
        </ErrorState>
      </div>
    </main>
  );
}
