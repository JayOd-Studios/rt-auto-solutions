/** Shared, confirmed content used on more than one page. No invented facts. */

export const PROMISES = [
  {
    title: "Fair and upfront pricing",
    body: "You get a clear price before work starts. No vague estimates and no surprise charges when you pick up the keys.",
  },
  {
    title: "Explained clearly",
    body: "We explain every service in plain language: what we found, what it needs and why. You always know what you are paying for.",
  },
  {
    title: "All makes and models",
    body: "Cars, SUVs and trucks of every make. Whatever you drive, we will tell you straight what it needs.",
  },
  {
    title: "Treated like family",
    body: "Every vehicle is treated like our own, and every customer like family. That is the standard from the first call to pickup.",
  },
] as const;

export const PROMISE_STATEMENT =
  "A clear price before work starts. Every repair explained in plain language. Whatever you drive, we tell you straight what it needs. Every vehicle treated like our own, and every customer like family.";

export const PROCESS_STEPS = [
  {
    n: "01",
    title: "Book",
    body: "Call, email or send the quote form. Tell us what the vehicle is doing and pick a time that works, or drop in during shop hours.",
  },
  {
    n: "02",
    title: "Diagnose",
    body: "We inspect and test the vehicle, then explain what we found, what it needs and what it will cost, in plain language.",
  },
  {
    n: "03",
    title: "Approve",
    body: "Nothing is repaired until you approve the work and the price. No surprises at pickup.",
  },
  {
    n: "04",
    title: "Pickup",
    body: "Pick up your vehicle and get back on the road with confidence. We explain what was done and answer your questions.",
  },
] as const;

/** Gallery on Project Details: kinds of work, with honest captions (no fake jobs). */
export const WORK_GALLERY = [
  { photo: "brake-disc", label: "Brake inspection", note: "Wheels off, pads and rotors checked." },
  { photo: "diagnostic-tool", label: "Diagnostics", note: "Testing to find the cause, not just the symptom." },
  { photo: "tire-change", label: "Tire changeovers", note: "Seasonal swaps, rotation and pressure checks." },
  { photo: "hands-engine", label: "Engine repairs", note: "Repairs explained before work starts." },
  { photo: "service-maintenance", label: "Oil and filter changes", note: "Routine care that keeps small problems small." },
  { photo: "brake-caliper", label: "Brake repairs", note: "Pads, rotors and brake feel." },
  { photo: "battery", label: "Battery and charging checks", note: "Basic electrical diagnostics only." },
  { photo: "car-lift", label: "Vehicle on the lift", note: "Inspections and under-vehicle checks." },
] as const;
