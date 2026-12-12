export type PropertyType = "APARTMENT" | "HOUSE" | "VILLA" | "LAND" | "COMMERCIAL";
export type ListingType = "SALE" | "RENT";
export type PropertySort = "newest" | "low-to-high" | "high-to-low";

export type PropertyListParams = {
  page?: number;
  limit?: number;
  location?: string;
  minPrice?: number;
  maxPrice?: number;
  propertyType?: PropertyType;
  listingType?: ListingType;
  bedrooms?: number;
  bathrooms?: number;
  sort?: PropertySort;
};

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
