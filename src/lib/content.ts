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

/** Home FAQ. Every answer is built only from facts already stated on the site. */
export const HOME_FAQS = [
  {
    q: "Do you work on all makes and models?",
    a: "Yes. Cars, SUVs and trucks of every make. Whatever you drive, we will tell you straight what it needs.",
  },
  {
    q: "How do I get a price?",
    a: "Call, email or send the quote form. We inspect the vehicle first, then give you a clear price before any work starts. A quote over the phone is an estimate until we see the vehicle.",
  },
  {
    q: "When are you open?",
    a: "Monday to Friday, 9:00 AM to 6:00 PM. Closed Saturday and Sunday. Hours follow Newfoundland time.",
  },
  {
    q: "Do I need an appointment?",
    a: "Walk-ins are welcome during shop hours. Calling ahead helps us plan the time for your vehicle.",
  },
  {
    q: "Do you do electrical work?",
    a: "We do basic electrical diagnostics only: starting, charging, battery and lighting concerns. Tell us what is happening and we will say plainly whether it is something we can take on.",
  },
  {
    q: "How does the quote form work?",
    a: "It opens your email app with a draft addressed to inquiry@rt-autosolutions.ca. Nothing is sent from this website until you press send in your email app.",
  },
] as const;
