export const SITE = {
  name: "RT Auto Solutions",
  legalName: "RT Auto Solutions Inc.",
  phoneDisplay: "+1 (709) 351-2408",
  phoneHref: "tel:+17093512408",
  email: "inquiry@rt-autosolutions.ca",
  address: {
    street: "61 Baird Place",
    city: "St. John's",
    region: "NL",
    postal: "A1B 2A7",
    country: "CA",
    full: "61 Baird Place, St. John's, NL A1B 2A7",
  },
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=RT+Auto+Solutions%2C+61+Baird+Place%2C+St.+John%27s%2C+NL+A1B+2A7",
  siteUrl: "https://jayod-studios.github.io/rt-auto-solutions/",
  logoOnBlack: "/assets/rt-auto-logo-on-black.png",
  logoTransparent: "/assets/rt-auto-logo-transparent.png",
  heroPhoto: "/assets/hero-engine.jpg",
} as const;

/** Main navigation, in order. */
export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Services", href: "/services" },
] as const;

export const CONTACT_LINK = { label: "Contact", href: "/contact" } as const;

/** "More info" dropdown links. The 404 page stays as a route, not a nav link. */
export const MORE_LINKS = [
  { label: "Service Details", href: "/service-details" },
  { label: "Project Details", href: "/project-details" },
  { label: "Quote Form", href: "/quote" },
  { label: "Terms", href: "/terms" },
  { label: "Privacy", href: "/privacy" },
] as const;

export const FOOTER_EXPLORE = [...NAV_LINKS, CONTACT_LINK] as const;

export type DayHours = {
  name: string;
  short: string;
  dayIndex: number;
  hours: string;
  closed?: boolean;
};

/** Shop hours: Monday to Friday, 9:00 AM to 6:00 PM, America/St_Johns. */
export const HOURS: DayHours[] = [
  { name: "Monday", short: "Mon", dayIndex: 1, hours: "9:00 AM – 6:00 PM" },
  { name: "Tuesday", short: "Tue", dayIndex: 2, hours: "9:00 AM – 6:00 PM" },
  { name: "Wednesday", short: "Wed", dayIndex: 3, hours: "9:00 AM – 6:00 PM" },
  { name: "Thursday", short: "Thu", dayIndex: 4, hours: "9:00 AM – 6:00 PM" },
  { name: "Friday", short: "Fri", dayIndex: 5, hours: "9:00 AM – 6:00 PM" },
  { name: "Saturday", short: "Sat", dayIndex: 6, hours: "Closed", closed: true },
  { name: "Sunday", short: "Sun", dayIndex: 0, hours: "Closed", closed: true },
];
