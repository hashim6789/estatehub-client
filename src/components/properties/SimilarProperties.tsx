import PropertyCard from "./PropertyCard";
import { PROPERTY_UI } from "@/src/constants";
import type { Property } from "@/src/types/property.type";

export default function SimilarProperties({ properties }: { properties: Property[] }) {
  if (properties.length === 0) return null;

  return (
    <section className="mt-12">
      <h2 className="text-2xl font-bold text-gray-900">{PROPERTY_UI.SIMILAR_TITLE}</h2>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </section>
  );
}
