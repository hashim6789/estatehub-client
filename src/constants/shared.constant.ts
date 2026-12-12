export const SHARED_MESSAGES = {
  REQUEST_FAILED: "Request failed.",
} as const;

export const SHARED_UI = {
  LOADING: "Loading...",
  PLEASE_WAIT: "Please wait...",
  SOMETHING_WENT_WRONG: "Something went wrong",
  TRY_AGAIN: "Try again",
  SELECT: "Select",
  BACK_TO_HOME: "Back to Home",
  REMOVE: "Remove",
  HOME: "Home",
  PROPERTIES: "Properties",
  LOGIN: "Login",
  REGISTER: "Register",
  LOGOUT: "Logout",
  DASHBOARD: "Dashboard",
  OPEN_MENU: "Open menu",
  EMPTY_VALUE: "-",
  FILE_SIZE_UNIT: "KB",
  CURRENCY: "₹",
  PREVIOUS: "Previous",
  NEXT: "Next",
  PAGE: "Page",
  OF: "of",
} as const;

export const ERROR_PAGE_UI = {
  NOT_FOUND_CODE: "404",
  NOT_FOUND_TITLE: "Page not found",
  NOT_FOUND_MESSAGE: "The page you are looking for does not exist or may have been moved.",
  SERVER_ERROR_CODE: "500",
  SERVER_ERROR_MESSAGE: "An unexpected error occurred on our side. Please try again later.",
  BROWSE_PROPERTIES: "Browse properties",
} as const;

export const APP_META = {
  TITLE: "EstateHub | Find Your Perfect Property",
  DESCRIPTION: "Discover properties and find your dream home.",
} as const;

export const APP_BRAND = {
  NAME: "EstateHub",
  TAGLINE: "Find your perfect property with us.",
  COPYRIGHT: "© 2026 EstateHub. All rights reserved.",
} as const;

export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  REGISTER: "/register",
  DASHBOARD: "/dashboard",
  DASHBOARD_PROPERTIES: "/dashboard/properties",
  DASHBOARD_INQUIRIES: "/dashboard/inquiries",
  PROPERTIES: "/properties",
  PROPERTIES_NEW: "/properties/new",
} as const;

export const PROPERTY_QUERY_KEYS = {
  LOCATION: "location",
  PROPERTY_TYPE: "propertyType",
  LISTING_TYPE: "listingType",
  MIN_PRICE: "minPrice",
  MAX_PRICE: "maxPrice",
  BEDROOMS: "bedrooms",
  SORT: "sort",
  CITY: "city",
  TYPE: "type",
} as const;

export const propertyRoute = (id: string) => `${ROUTES.PROPERTIES}/${encodeURIComponent(id)}`;
export const propertyEditRoute = (id: string) => `${ROUTES.PROPERTIES}/${encodeURIComponent(id)}/edit`;

export const propertySearchRoute = ({
  location,
  propertyType,
  listingType,
  minPrice,
  maxPrice,
  bedrooms,
  sort,
}: {
  location?: string;
  propertyType?: string;
  listingType?: string;
  minPrice?: string;
  maxPrice?: string;
  bedrooms?: string;
  sort?: string;
} = {}) => {
  const query = new URLSearchParams();

  if (location?.trim()) query.set(PROPERTY_QUERY_KEYS.LOCATION, location.trim());
  if (propertyType) query.set(PROPERTY_QUERY_KEYS.PROPERTY_TYPE, propertyType);
  if (listingType) query.set(PROPERTY_QUERY_KEYS.LISTING_TYPE, listingType);
  if (minPrice) query.set(PROPERTY_QUERY_KEYS.MIN_PRICE, minPrice);
  if (maxPrice) query.set(PROPERTY_QUERY_KEYS.MAX_PRICE, maxPrice);
  if (bedrooms) query.set(PROPERTY_QUERY_KEYS.BEDROOMS, bedrooms);
  if (sort && sort !== "newest") query.set(PROPERTY_QUERY_KEYS.SORT, sort);

  const search = query.toString();
  return search ? `${ROUTES.PROPERTIES}?${search}` : ROUTES.PROPERTIES;
};


