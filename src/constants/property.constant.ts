import type { FieldDef } from "@/src/components/form";
import type { PropertyFormData } from "@/src/validations/property/property.schema";

export const propertyTypeOptions = [
  { label: "Apartment", value: "APARTMENT" },
  { label: "House", value: "HOUSE" },
  { label: "Villa", value: "VILLA" },
  { label: "Land", value: "LAND" },
  { label: "Commercial", value: "COMMERCIAL" },
];

export const listingTypeOptions = [
  { label: "For Sale", value: "SALE" },
  { label: "For Rent", value: "RENT" },
];

export const propertyFormFields: FieldDef<PropertyFormData>[] = [
  { name: "title", label: "Title", type: "text", placeholder: "Modern family villa" },
  { name: "description", label: "Description", type: "textarea", placeholder: "Describe the property...", rows: 4 },
  { name: "price", label: "Price (INR)", type: "number", placeholder: "8500000", min: 0 },
  { name: "city", label: "City", type: "text", placeholder: "Thrissur" },
  { name: "address", label: "Address", type: "text", placeholder: "Full address" },
  { name: "propertyType", label: "Property Type", type: "select", options: propertyTypeOptions, placeholder: "Select type" },
  { name: "listingType", label: "Listing Type", type: "select", options: listingTypeOptions, placeholder: "Select listing" },
  { name: "bedrooms", label: "Bedrooms", type: "number", min: 0, step: 1 },
  { name: "bathrooms", label: "Bathrooms", type: "number", min: 0, step: 1 },
  { name: "area", label: "Area (sqft)", type: "number", min: 0 },
  { name: "images", label: "Property Images", type: "file", accept: "image/*", multiple: true },
  { name: "isPublished", label: "Published", type: "checkbox" },
];

export const propertyDefaultValues: PropertyFormData = {
  title: "",
  description: "",
  price: 0,
  city: "",
  address: "",
  propertyType: "HOUSE",
  listingType: "SALE",
  bedrooms: 0,
  bathrooms: 0,
  area: 0,
  images: [],
  isPublished: true,
};
