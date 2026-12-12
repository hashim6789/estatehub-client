import Image from "next/image";
import Link from "next/link";
import { BedDouble, Bath, MapPin, Maximize } from "lucide-react";
import type { Property } from "@/src/types/property.type";
import { PROPERTY_UI, PROPERTY_CARD_IMAGE_FALLBACK, SHARED_UI, propertyRoute } from "@/src/constants";

export type { Property };

export default function PropertyCard({ property }: { property: Property }) {
  const location = property.location || [property.city, property.address].filter(Boolean).join(", ");
  const type = property.type || property.propertyType;
  const image = property.image || property.images?.[0]?.url || PROPERTY_CARD_IMAGE_FALLBACK;

  return (
    <Link
      href={propertyRoute(property.id)}
      className="group overflow-hidden rounded-xl border bg-white transition hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative h-56 overflow-hidden bg-gray-100">
        <Image src={image} alt={property.title} fill className="object-cover transition duration-300 group-hover:scale-105" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
      </div>

      <div className="p-5">
        <span className="text-sm font-medium text-blue-600">{type}</span>
        <h3 className="mt-2 text-lg font-bold text-gray-900">{property.title}</h3>
        <p className="mt-2 flex items-center gap-1 text-sm text-gray-500">
          <MapPin size={16} />
          {location || SHARED_UI.EMPTY_VALUE}
        </p>
        <h4 className="mt-4 text-xl font-bold text-blue-700">{SHARED_UI.CURRENCY}{Number(property.price).toLocaleString("en-IN")}</h4>
        <div className="mt-4 flex justify-between border-t pt-4 text-sm text-gray-500">
          <span className="flex items-center gap-1"><BedDouble size={16} />{property.bedrooms} {PROPERTY_UI.BEDS}</span>
          <span className="flex items-center gap-1"><Bath size={16} />{property.bathrooms} {PROPERTY_UI.BATHS}</span>
          <span className="flex items-center gap-1"><Maximize size={16} />{property.area} {PROPERTY_UI.SQFT_LABEL}</span>
        </div>
      </div>
    </Link>
  );
}

