
import Link from "next/link";
import { Home, Menu } from "lucide-react";

export default function Navbar() {
  return (
    <header className="border-b bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <Home className="text-blue-600" />
          <span className="text-xl font-bold text-gray-900">
            EstateHub
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link href="/">Home</Link>
          <Link href="/properties">Properties</Link>
          <Link href="/login">Login</Link>
          <Link
            href="/register"
            className="rounded-lg bg-blue-600 px-5 py-2 text-white"
          >
            Register
          </Link>
        </div>

        <button className="md:hidden" aria-label="Open menu">
          <Menu />
        </button>
      </nav>
    </header>
  );
}
