export const HOME_UI = {
  HERO_KICKER: "FIND YOUR DREAM PROPERTY",
  HERO_TITLE_PREFIX: "Find a place you'll",
  HERO_TITLE_HIGHLIGHT: " love to call home.",
  HERO_SUBTITLE: "Discover apartments, villas and houses that match your lifestyle and budget.",
  HERO_LOCATION_PLACEHOLDER: "Enter city or location",
  HERO_ALL_PROPERTIES: "All Properties",
  HERO_ALL_VALUE: "All",
  HERO_SEARCH: "Search",
  FEATURED_TITLE: "Featured Properties",
  FEATURED_SUBTITLE: "Explore some of our latest property listings.",
  FEATURED_EMPTY: "No featured properties yet.",
  FEATURED_BROWSE: "Browse all properties",
  CATEGORIES_TITLE: "Explore by category",
  CATEGORIES_SUBTITLE: "Find the right property for your needs.",
  WHY_TITLE: "Why Choose EstateHub?",
  WHY_SUBTITLE: "Everything you need to find your next property.",
  CTA_TITLE: "Ready to find your dream property?",
  CTA_SUBTITLE: "Start exploring properties today.",
  CTA_BUTTON: "Explore Properties",
} as const;

export const HOME_CATEGORIES = [
  { name: "Apartments", type: "APARTMENT" },
  { name: "Houses", type: "HOUSE" },
  { name: "Villas", type: "VILLA" },
  { name: "Land", type: "LAND" },
] as const;

export const HOME_FEATURES = [
  {
    key: "trusted",
    title: "Trusted Listings",
    description: "Explore property listings with clear information and details.",
  },
  {
    key: "search",
    title: "Easy Property Search",
    description: "Find properties based on location, price and property type.",
  },
  {
    key: "inquiry",
    title: "Direct Inquiries",
    description: "Contact property owners directly through our inquiry system.",
  },
] as const;


