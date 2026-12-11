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
  PROPERTIES: "/properties",
  PROPERTIES_NEW: "/properties/new",
} as const;

export const propertyRoute = (id: string) => `${ROUTES.PROPERTIES}/${id}`;
export const propertyEditRoute = (id: string) => `${ROUTES.PROPERTIES}/${id}/edit`;


