import type { FieldDef } from "@/src/components/form";
import type { InquiryFormData } from "@/src/validations/inquiry/inquiry.schema";
import type { PropertyFormData } from "@/src/validations/property/property.schema";

export const PROPERTY_IMAGE_FALLBACK = "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200";
export const PROPERTY_CARD_IMAGE_FALLBACK = "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800";

export const propertyTypeOptions = [
  { label: "Apartment", value: "APARTMENT" },
  { label: "House", value: "HOUSE" },
  { label: "Villa", value: "VILLA" },
  { label: "Land", value: "LAND" },
  { label: "Commercial", value: "COMMERCIAL" },
] as const;

export const listingTypeOptions = [
  { label: "For Sale", value: "SALE" },
  { label: "For Rent", value: "RENT" },
] as const;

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
  { name: "isFeatured", label: "Featured", type: "checkbox" },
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
  isFeatured: false,
};

export const PROPERTY_UI = {
  DASHBOARD_TITLE: "My Properties",
  DASHBOARD_SUBTITLE: "Manage your property listings.",
  ADD_PROPERTY: "Add Property",
  NO_PROPERTIES: "No properties yet.",
  CREATE_FIRST: "Create your first property",
  LOADING_PROPERTIES: "Loading properties...",
  LOADING_DETAILS: "Loading property details...",
  TABLE_TITLE: "Title",
  TABLE_CITY: "City",
  TABLE_TYPE: "Type",
  TABLE_PRICE: "Price",
  TABLE_STATUS: "Status",
  TABLE_ACTIONS: "Actions",
  PUBLISHED: "Published",
  DRAFT: "Draft",
  EDIT: "Edit",
  DELETE: "Delete",
  NEW_TITLE: "Add Property",
  NEW_SUBTITLE: "Create a new property listing.",
  BACK_TO_LIST: "Back to list",
  CREATE_SUBMIT: "Create Property",
  EDIT_TITLE: "Edit Property",
  EDIT_SUBTITLE: "Update your property listing.",
  UPDATE_SUBMIT: "Update Property",
  CURRENT_IMAGES: "Current Images",
  REMOVE: "Remove",
  EDIT_IMAGES_NOTE: "New uploads will be added. Removed images are deleted on save.",
  LIST_TITLE: "Explore Properties",
  LIST_SUBTITLE: "Find your perfect property in Kerala.",
  SEARCH_FILTER: "Search and Filter",
  SEARCH_LOCATION: "Search city or location",
  MIN_PRICE: "Minimum price (₹)",
  MAX_PRICE: "Maximum price (₹)",
  ALL_TYPES: "All property types",
  ANY_BEDROOMS: "Any bedrooms",
  BEDROOMS_1: "1+ bedrooms",
  BEDROOMS_2: "2+ bedrooms",
  BEDROOMS_3: "3+ bedrooms",
  BEDROOMS_4: "4+ bedrooms",
  SORT_NEWEST: "Newest first",
  SORT_LOW_HIGH: "Price: Low to High",
  SORT_HIGH_LOW: "Price: High to Low",
  APPLY_FILTERS: "Apply Filters",
  RESET_FILTERS: "Reset Filters",
  CLEAR_FILTERS: "Clear Filters",
  NO_RESULTS: "No properties found",
  NO_RESULTS_HINT: "Try changing your search or filters, or add a new property.",
  PREVIOUS: "Previous",
  NEXT: "Next",
  PAGE: "Page",
  OF: "of",
  PROPERTIES_FOUND: "properties found",
  BACK_TO_PROPERTIES: "← Back to properties",
  NOT_FOUND: "Property not found",
  DESCRIPTION: "Description",
  NO_DESCRIPTION: "No description provided.",
  BEDROOMS: "Bedrooms",
  BATHROOMS: "Bathrooms",
  SQFT: "Sq. ft.",
  SQFT_LABEL: "sqft",
  SEND_INQUIRY: "Send an Inquiry",
  INQUIRY_SUCCESS: "Your inquiry has been submitted successfully!",
  YOUR_NAME: "Your name",
  YOUR_EMAIL: "Your email",
  INQUIRY_MESSAGE: "Message",
  INQUIRY_PLACEHOLDER: "I'm interested in this property...",
  SUBMIT_INQUIRY: "Submit Inquiry",
  PREV_IMAGE: "Previous image",
  NEXT_IMAGE: "Next image",
  BEDS: "Beds",
  BATHS: "Baths",
  SIMILAR_TITLE: "Similar properties",
} as const;

export const inquiryFormFields: FieldDef<InquiryFormData>[] = [
  { name: "name", label: PROPERTY_UI.YOUR_NAME, type: "text", placeholder: PROPERTY_UI.YOUR_NAME },
  { name: "email", label: PROPERTY_UI.YOUR_EMAIL, type: "email", placeholder: PROPERTY_UI.YOUR_EMAIL },
  { name: "message", label: PROPERTY_UI.INQUIRY_MESSAGE, type: "textarea", placeholder: PROPERTY_UI.INQUIRY_PLACEHOLDER, rows: 4 },
];

export const inquiryDefaultValues: InquiryFormData = {
  name: "",
  email: "",
  message: "",
};

export const PROPERTY_MESSAGES = {
  LOAD_FAILED: "Failed to load properties",
  CREATE_FAILED: "Failed to create property",
  CREATE_SUCCESS: "Property created successfully.",
  UPDATE_FAILED: "Failed to update property",
  UPDATE_SUCCESS: "Property updated successfully.",
  DELETE_FAILED: "Failed to delete property",
  DELETE_SUCCESS: "Property deleted successfully.",
  DELETE_CONFIRM: "Delete this property?",
  DELETE_CONFIRM_TEXT: "This action cannot be undone.",
  DELETE_CONFIRM_BUTTON: "Delete",
  CANCEL_BUTTON: "Cancel",
  LOAD_ONE_FAILED: "Failed to load property",
  NOT_FOUND: "Property not found",
  INQUIRY_FAILED: "Failed to submit inquiry",
} as const;
export const PROPERTY_VALIDATION = {
  TITLE_MIN: "Title must be at least 3 characters",
  DESCRIPTION_MIN: "Description must be at least 10 characters",
  PRICE_POSITIVE: "Price must be greater than 0",
  CITY_REQUIRED: "City is required",
  ADDRESS_REQUIRED: "Address is required",
  BEDROOMS_MIN: "Bedrooms cannot be negative",
  BATHROOMS_MIN: "Bathrooms cannot be negative",
  AREA_POSITIVE: "Area must be greater than 0",
  INVALID_FILE: "Invalid file",
  IMAGE_REQUIRED: "At least one image is required",
  IMAGE_ONLY: "Only image files are allowed",
  IMAGE_TOO_LARGE: "Image must be 5MB or smaller",
} as const;

export const INQUIRY_VALIDATION = {
  NAME_MIN: "Name must contain at least 2 characters",
  EMAIL_REQUIRED: "Email is required",
  EMAIL_INVALID: "Please provide a valid email address",
  MESSAGE_MIN: "Message must contain at least 10 characters",
  MESSAGE_MAX: "Message must contain at most 2000 characters",
} as const;
