export type PropertyType = "APARTMENT" | "HOUSE" | "VILLA" | "LAND" | "COMMERCIAL";
export type ListingType = "SALE" | "RENT";

export type PropertyImage = { id: string; url: string };

export type Property = {
  id: string;
  title: string;
  description?: string;
  price: number;
  city: string;
  address: string;
  propertyType: PropertyType;
  listingType: ListingType;
  bedrooms: number;
  bathrooms: number;
  area: number;
  isFeatured?: boolean;
  isPublished?: boolean;
  images?: PropertyImage[];
  ownerId?: string;
  createdAt?: string;
  // legacy/display compat
  location?: string;
  type?: string;
  image?: string;
};

export type PropertyPayload = {
  title: string;
  description: string;
  price: number;
  city: string;
  address: string;
  propertyType: PropertyType;
  listingType: ListingType;
  bedrooms: number;
  bathrooms: number;
  area: number;
  isPublished: boolean;
  imageUrl?: string;
};
