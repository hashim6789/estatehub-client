"use client";

import Link from "next/link";
import { Home, Menu } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/src/providers/AuthProvider";
import { APP_BRAND, AUTH_MESSAGES, AUTH_UI, ROUTES, SHARED_UI } from "@/src/constants";
import { toast } from "@/src/configs";

export default function Navbar() {
  const router = useRouter();
  const { user, isLoading, logout } = useAuth();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      toast.success(AUTH_MESSAGES.LOGOUT_SUCCESS);
    } catch {
      toast.error(AUTH_MESSAGES.LOGOUT_FAILED);
    }
    setOpen(false);
    router.push(ROUTES.HOME);
    router.refresh();
  };

  return (
    <header className="border-b bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href={ROUTES.HOME} className="flex items-center gap-2">
          <Home className="text-blue-600" />
          <span className="text-xl font-bold text-gray-900">{APP_BRAND.NAME}</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link href={ROUTES.HOME}>{SHARED_UI.HOME}</Link>
          <Link href={ROUTES.PROPERTIES}>{SHARED_UI.PROPERTIES}</Link>
          {!isLoading && user ? (
            <>
              <Link href={ROUTES.DASHBOARD}>{SHARED_UI.DASHBOARD}</Link>
              <span className="text-sm text-gray-600">{AUTH_UI.NAV_GREETING}, {user.name.split(" ")[0]}</span>
              <button onClick={handleLogout} className="rounded-lg border border-gray-300 px-5 py-2 text-gray-700 hover:bg-gray-50">
                {SHARED_UI.LOGOUT}
              </button>
            </>
          ) : (
            <>
              <Link href={ROUTES.LOGIN}>{SHARED_UI.LOGIN}</Link>
              <Link href={ROUTES.REGISTER} className="rounded-lg bg-blue-600 px-5 py-2 text-white">
                {SHARED_UI.REGISTER}
              </Link>
            </>
          )}
        </div>

        <button className="md:hidden" aria-label={SHARED_UI.OPEN_MENU} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((v) => !v)}>
          <Menu />
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            <Link href={ROUTES.HOME} onClick={() => setOpen(false)}>{SHARED_UI.HOME}</Link>
            <Link href={ROUTES.PROPERTIES} onClick={() => setOpen(false)}>{SHARED_UI.PROPERTIES}</Link>
            {!isLoading && user ? (
              <>
                <Link href={ROUTES.DASHBOARD} onClick={() => setOpen(false)}>{SHARED_UI.DASHBOARD}</Link>
                <button onClick={handleLogout} className="text-left text-gray-700">{SHARED_UI.LOGOUT}</button>
              </>
            ) : (
              <>
                <Link href={ROUTES.LOGIN} onClick={() => setOpen(false)}>{SHARED_UI.LOGIN}</Link>
                <Link href={ROUTES.REGISTER} onClick={() => setOpen(false)}>{SHARED_UI.REGISTER}</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
