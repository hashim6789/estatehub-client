import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PropertyDetailsClient from "./PropertyDetailsClient";
import { API_BASE_URL, APP_BRAND, APP_META, propertyRoute } from "@/src/constants";
import type { Property } from "@/src/types/property.type";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

const PROPERTY_REVALIDATE_SECONDS = 3600;

// Per-property data comes from the API at request time (ISR-cached via the
// fetch revalidate below) inside a Suspense boundary (Cache Components).

/** Server-side fetch (ISR-cached) shared by metadata generation and the page body. */
async function fetchProperty(id: string): Promise<Property | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/properties/${encodeURIComponent(id)}`, {
      next: { revalidate: PROPERTY_REVALIDATE_SECONDS },
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { data?: { property?: Property } };
    return json.data?.property ?? null;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const property = await fetchProperty(id);

  if (!property) notFound();

  const title = `${property.title} in ${property.city} | ${APP_BRAND.NAME}`;
  const description = (property.description || APP_META.DESCRIPTION).slice(0, 160);
  const firstImage = property.images?.[0]?.url || property.image;

  return {
    title,
    description,
    alternates: { canonical: propertyRoute(id) },
    openGraph: {
      title,
      description,
      type: "website",
      images: firstImage ? [{ url: firstImage, alt: property.title }] : undefined,
    },
  };
}

function propertyJsonLd(property: Property) {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: property.title,
    description: property.description,
    ...(property.images?.length ? { image: property.images.map((img) => img.url) } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: property.address,
      addressLocality: property.city,
    },
    offers: {
      "@type": "Offer",
      price: Number(property.price),
      priceCurrency: "INR",
    },
  };
}

// No <Suspense> wrapper: the property is awaited before streaming starts,
// so unknown ids produce a true 404 status (not a streamed 200 shell).
export default async function PropertyDetailsPage({ params }: PageProps) {
  const { id } = await params;
  const property = await fetchProperty(id);

  if (!property) notFound();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(propertyJsonLd(property)) }}
      />
      <PropertyDetailsClient id={id} initialProperty={property} />
    </>
  );
}
