
import Link from "next/link";
import { Building2, House, Castle, Trees } from "lucide-react";

const categories = [
  { name: "Apartments", type: "Apartment", icon: Building2 },
  { name: "Houses", type: "House", icon: House },
  { name: "Villas", type: "Villa", icon: Castle },
  { name: "Land", type: "Land", icon: Trees },
];

export default function Categories() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">
          Explore by category
        </h2>
        <p className="mt-2 text-gray-500">
          Find the right property for your needs.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <Link
              key={category.type}
              href={`/properties?type=${category.type}`}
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
