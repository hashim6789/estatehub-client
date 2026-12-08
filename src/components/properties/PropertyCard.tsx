
import Link from "next/link";
import { BedDouble, Bath, MapPin, Maximize } from "lucide-react";

export interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  area: number;
  image: string;
  type: string;
}

export default function PropertyCard({
  property,
}: {
  property: Property;
}) {
  return (
    <Link
      href={`/properties/${property.id}`}
      className="group overflow-hidden rounded-xl border bg-white transition hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="h-56 overflow-hidden bg-gray-100">
        <img
          src={property.image}
          alt={property.title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </div>

      <div className="p-5">
        <span className="text-sm font-medium text-blue-600">
          {property.type}
        </span>

        <h3 className="mt-2 text-lg font-bold text-gray-900">
          {property.title}
        </h3>

        <p className="mt-2 flex items-center gap-1 text-sm text-gray-500">
          <MapPin size={16} />
          {property.location}
        </p>

        <h4 className="mt-4 text-xl font-bold text-blue-700">
          ₹{property.price.toLocaleString("en-IN")}
        </h4>

        <div className="mt-4 flex justify-between border-t pt-4 text-sm text-gray-500">
          <span className="flex items-center gap-1">
            <BedDouble size={16} />
            {property.bedrooms} Beds
          </span>

          <span className="flex items-center gap-1">
            <Bath size={16} />
            {property.bathrooms} Baths
          </span>

          <span className="flex items-center gap-1">
            <Maximize size={16} />
            {property.area} sqft
          </span>
        </div>
      </div>
    </Link>
  );
}
