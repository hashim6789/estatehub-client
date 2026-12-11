"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { HOME_UI, ROUTES, propertyTypeOptions } from "@/src/constants";

export default function Hero() {
  const [location, setLocation] = useState("");
  const [type, setType] = useState<string>(HOME_UI.HERO_ALL_VALUE);

  const router = useRouter();

  function handleSearch() {
    const params = new URLSearchParams();

    if (location.trim()) {
      params.set("city", location.trim());
    }

    if (type !== HOME_UI.HERO_ALL_VALUE) {
      params.set("type", type);
    }

    router.push(`${ROUTES.PROPERTIES}?${params.toString()}`);
  }

  return (
    <section className="relative overflow-hidden bg-slate-900 px-6 py-24 text-white md:py-32">
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-blue-950/60" />

      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="mb-4 font-medium text-blue-400">
            {HOME_UI.HERO_KICKER}
          </p>

          <h1 className="text-4xl font-bold leading-tight md:text-6xl">
            {HOME_UI.HERO_TITLE_PREFIX}
            <span className="text-blue-400">{HOME_UI.HERO_TITLE_HIGHLIGHT}</span>
          </h1>

          <p className="mt-6 text-lg text-gray-300">
            {HOME_UI.HERO_SUBTITLE}
          </p>

          <div className="mt-10 flex flex-col gap-3 rounded-xl bg-white p-3 shadow-xl md:flex-row">
            <input
              type="text"
              placeholder={HOME_UI.HERO_LOCATION_PLACEHOLDER}
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="min-w-0 flex-1 rounded-lg px-4 py-3 text-gray-900 outline-none"
            />

            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="rounded-lg border px-4 py-3 text-gray-900"
            >
              <option value={HOME_UI.HERO_ALL_VALUE}>{HOME_UI.HERO_ALL_PROPERTIES}</option>
              {propertyTypeOptions.map((o) => (
                <option key={o.value} value={o.label}>{o.label}</option>
              ))}
            </select>

            <button
              onClick={handleSearch}
              className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
            >
              <Search size={18} />
              {HOME_UI.HERO_SEARCH}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
