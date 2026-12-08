
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 bg-gray-900 text-white">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <h2 className="text-xl font-bold">EstateHub</h2>

        <p className="mt-3 text-gray-400">
          Find your perfect property with us.
        </p>

        <div className="mt-6 flex flex-wrap gap-6 text-sm">
          <Link href="/">Home</Link>
          <Link href="/properties">Properties</Link>
          <Link href="/login">Login</Link>
        </div>

        <p className="mt-8 text-sm text-gray-500">
          © 2026 EstateHub. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
