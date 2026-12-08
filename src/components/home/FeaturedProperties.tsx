
import PropertyCard, {
  Property,
} from "@/src/components/properties/PropertyCard";

const properties: Property[] = [
  {
    id: "1",
    title: "Modern Luxury Villa",
    location: "Thrissur, Kerala",
    price: 8500000,
    bedrooms: 4,
    bathrooms: 3,
    area: 2400,
    type: "Villa",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800",
  },
  {
    id: "2",
    title: "Premium City Apartment",
    location: "Kochi, Kerala",
    price: 5500000,
    bedrooms: 3,
    bathrooms: 2,
    area: 1600,
    type: "Apartment",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
  },
  {
    id: "3",
    title: "Beautiful Family House",
    location: "Calicut, Kerala",
    price: 6500000,
    bedrooms: 3,
    bathrooms: 3,
    area: 1900,
    type: "House",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
  },
];

export default function FeaturedProperties() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">
          Featured Properties
        </h2>

        <p className="mt-2 text-gray-500">
          Explore some of our latest property listings.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {properties.map((property) => (
          <PropertyCard
            key={property.id}
            property={property}
          />
        ))}
      </div>
    </section>
  );
}
