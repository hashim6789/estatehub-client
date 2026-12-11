"use client";

import Link from "next/link";
import { Home, Menu } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/src/providers/AuthProvider";

export default function Navbar() {
  const router = useRouter();
  const { user, isLoading, logout } = useAuth();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    setOpen(false);
    router.push("/");
    router.refresh();
  };

  return (
    <header className="border-b bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <Home className="text-blue-600" />
          <span className="text-xl font-bold text-gray-900">EstateHub</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link href="/">Home</Link>
          <Link href="/properties">Properties</Link>
          {!isLoading && user ? (
            <>
              <Link href="/dashboard">Dashboard</Link>
              <span className="text-sm text-gray-600">Hi, {user.name.split(" ")[0]}</span>
              <button onClick={handleLogout} className="rounded-lg border border-gray-300 px-5 py-2 text-gray-700 hover:bg-gray-50">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login">Login</Link>
              <Link href="/register" className="rounded-lg bg-blue-600 px-5 py-2 text-white">
                Register
              </Link>
            </>
          )}
        </div>

        <button className="md:hidden" aria-label="Open menu" onClick={() => setOpen((v) => !v)}>
          <Menu />
        </button>
      </nav>

      {open && (
        <div className="border-t px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            <Link href="/" onClick={() => setOpen(false)}>Home</Link>
            <Link href="/properties" onClick={() => setOpen(false)}>Properties</Link>
            {!isLoading && user ? (
              <>
                <Link href="/dashboard" onClick={() => setOpen(false)}>Dashboard</Link>
                <button onClick={handleLogout} className="text-left text-gray-700">Logout</button>
              </>
            ) : (
              <>
                <Link href="/login" onClick={() => setOpen(false)}>Login</Link>
                <Link href="/register" onClick={() => setOpen(false)}>Register</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
