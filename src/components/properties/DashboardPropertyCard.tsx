import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Bath, BedDouble, MapPin, Maximize } from "lucide-react";
import { PROPERTY_CARD_IMAGE_FALLBACK, PROPERTY_UI, SHARED_UI, propertyEditRoute, propertyRoute } from "@/src/constants";
import type { Property } from "@/src/types/property.type";

type DashboardPropertyCardProps = {
  property: Property;
  onDelete: (id: string) => Promise<void>;
};

export default function DashboardPropertyCard({ property, onDelete }: DashboardPropertyCardProps) {
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await onDelete(property.id);
    } finally {
      setDeleting(false);
    }
  };
  const location = property.location || [property.city, property.address].filter(Boolean).join(", ");
  const type = property.type || property.propertyType;
  const image = property.image || property.images?.[0]?.url || PROPERTY_CARD_IMAGE_FALLBACK;

  return (
    <article className="overflow-hidden rounded-xl border bg-white transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-48 overflow-hidden bg-gray-100">
        <Link href={propertyRoute(property.id)} className="absolute inset-0">
          <Image src={image} alt={property.title} fill className="object-cover transition duration-300 hover:scale-105" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
        </Link>
        <span
          className={`absolute right-3 top-3 rounded-full px-2 py-1 text-xs font-medium ${
            property.isPublished ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"
          }`}
        >
          {property.isPublished ? PROPERTY_UI.PUBLISHED : PROPERTY_UI.DRAFT}
        </span>
      </div>

      <div className="p-5">
        <span className="text-sm font-medium text-blue-600">{type}</span>
        <Link href={propertyRoute(property.id)} className="mt-2 block">
          <h3 className="text-lg font-bold text-gray-900 hover:text-blue-700">{property.title}</h3>
        </Link>
        <p className="mt-2 flex items-center gap-1 text-sm text-gray-500">
          <MapPin size={16} />
          {location || SHARED_UI.EMPTY_VALUE}
        </p>
        <h4 className="mt-4 text-xl font-bold text-blue-700">
          {SHARED_UI.CURRENCY}
          {Number(property.price).toLocaleString("en-IN")}
        </h4>

        <div className="mt-4 flex justify-between border-t pt-4 text-sm text-gray-500">
          <span className="flex items-center gap-1">
            <BedDouble size={16} />
            {property.bedrooms} {PROPERTY_UI.BEDS}
          </span>
          <span className="flex items-center gap-1">
            <Bath size={16} />
            {property.bathrooms} {PROPERTY_UI.BATHS}
          </span>
          <span className="flex items-center gap-1">
            <Maximize size={16} />
            {property.area} {PROPERTY_UI.SQFT_LABEL}
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between border-t pt-4">
          <Link href={propertyEditRoute(property.id)} className="text-sm font-medium text-blue-600 hover:underline">
            {PROPERTY_UI.EDIT}
          </Link>
          <button
            type="button"
            disabled={deleting}
            onClick={() => void handleDelete()}
            className="text-sm font-medium text-red-600 hover:underline disabled:cursor-wait disabled:opacity-50"
          >
            {PROPERTY_UI.DELETE}
          </button>
        </div>
      </div>
    </article>
  );
}
