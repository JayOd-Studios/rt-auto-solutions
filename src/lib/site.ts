export const SITE = {
  name: "RT Auto Solutions",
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
} as const;

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
] as const;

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
