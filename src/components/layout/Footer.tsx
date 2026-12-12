import Link from "next/link";
import { APP_BRAND, SHARED_UI, ROUTES } from "@/src/constants";

export default function Footer() {
  return (
    <footer className="mt-16 bg-gray-900 text-white">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <h2 className="text-xl font-bold">{APP_BRAND.NAME}</h2>

        <p className="mt-3 text-gray-400">
          {APP_BRAND.TAGLINE}
        </p>

        <div className="mt-6 flex flex-wrap gap-6 text-sm">
          <Link href={ROUTES.HOME}>{SHARED_UI.HOME}</Link>
          <Link href={ROUTES.PROPERTIES}>{SHARED_UI.PROPERTIES}</Link>
          <Link href={ROUTES.LOGIN}>{SHARED_UI.LOGIN}</Link>
        </div>

        <p className="mt-8 text-sm text-gray-500">
          {APP_BRAND.COPYRIGHT}
        </p>
      </div>
    </footer>
  );
}
