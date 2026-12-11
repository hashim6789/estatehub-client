import Link from "next/link";
import { Building2, House, Castle, Trees } from "lucide-react";
import { HOME_UI, HOME_CATEGORIES, propertySearchRoute } from "@/src/constants";

const icons = {
  APARTMENT: Building2,
  HOUSE: House,
  VILLA: Castle,
  LAND: Trees,
} as const;

export default function Categories() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">
          {HOME_UI.CATEGORIES_TITLE}
        </h2>
        <p className="mt-2 text-gray-500">
          {HOME_UI.CATEGORIES_SUBTITLE}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
        {HOME_CATEGORIES.map((category) => {
          const Icon = icons[category.type] ?? Building2;

          return (
            <Link
              key={category.type}
              href={propertySearchRoute({ propertyType: category.type })}
              className="rounded-xl border p-7 text-center transition hover:border-blue-500 hover:shadow-lg"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                <Icon size={28} />
              </div>

              <h3 className="mt-4 font-semibold text-gray-900">
                {category.name}
              </h3>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
