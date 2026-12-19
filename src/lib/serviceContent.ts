import { ELECTRICAL_SERVICE, SERVICES } from "@/lib/services";

export type NeedGroup = {
  id: string;
  title: string;
  line: string;
  serviceIds: string[];
};

/** Services grouped by what the driver needs, not by shop department. */
export const NEED_GROUPS: NeedGroup[] = [
  {
    id: "find-the-problem",
    title: "A warning light, a noise or odd behaviour",
    line: "Start with a diagnosis. We find the cause before anything is replaced.",
    serviceIds: ["diagnostics", "auto-repair", "electrical"],
  },
  {
    id: "safety-and-wear",
    title: "Brakes, tires and inspections",
    line: "Safety items checked and sorted, with the price agreed first.",
    serviceIds: ["brakes", "tires", "inspections"],
  },
  {
    id: "routine-care",
    title: "Routine care and cold air",
    line: "Oil, maintenance checks and air conditioning for the seasons here.",
    serviceIds: ["maintenance", "air-conditioning"],
  },
];

export type ServiceDetail = {
  id: string;
  name: string;
  tag: string;
  lead: string;
  /** What the driver notices: taken from the service's listed signs. */
  symptoms: readonly string[];
  /** What we check and do: taken from the service's listed scope. */
  diagnosis: readonly string[];
  /** The fix, in plain words. Limited to what the shop states it offers. */
  fix: string;
  /** One or two plain answers grounded in the site's stated terms. */
  faqs: { q: string; a: string }[];
};

const PRICE_LOGIC =
  "Quoted after inspection. We explain what we found, what it needs and what it costs, and no work starts until you approve it.";
const TIME_LOGIC =
  "Confirmed when you book. Parts availability and repair time can vary, and we tell you if anything changes.";

/** Price and time logic are the same for every service. No invented prices or durations. */
export const PRICE_LINE = PRICE_LOGIC;
export const TIME_LINE = TIME_LOGIC;

const FIX_BY_ID: Record<string, string> = {
  diagnostics:
    "We test to find the cause, not just the symptom. Then we explain what it needs and quote the repair before any work starts.",
  "auto-repair": "We repair the cause and explain the repair before work starts.",
  maintenance:
    "We change the oil and filter, carry out the routine checks and tell you about anything else the vehicle needs.",
  brakes:
    "We repair what the inspection shows: pads, rotors and the brake issues we can take on, after your approval.",
  tires:
    "We carry out the changeover, rotation, balancing or pressure check the vehicle needs.",
  inspections:
    "We carry out the inspection and explain everything we find in plain language, so you can decide what to do next.",
  "air-conditioning":
    "We carry out the A/C service the vehicle needs to get the cold air back.",
  electrical:
    "Basic electrical diagnostics only. If the job is outside that, we tell you plainly instead of taking it on.",
};

const EXTRA_FAQ_BY_ID: Record<string, { q: string; a: string }[]> = {
  diagnostics: [
    {
      q: "Will you just replace the part the code points to?",
      a: "No. A code points to a system, not a part. We test to find the cause before anything is replaced.",
    },
  ],
  "auto-repair": [
    {
      q: "Do you work on all makes and models?",
      a: "Yes. Cars, SUVs and trucks of every make.",
    },
  ],
  maintenance: [
    {
      q: "Can I get an oil change without an appointment?",
      a: "Walk-ins are welcome during shop hours. Calling ahead helps us plan the time.",
    },
  ],
  brakes: [
    {
      q: "The brakes squeal. Can I keep driving?",
      a: "Have them checked before you rely on them. We inspect the brakes with the wheels off and tell you what they need.",
    },
  ],
  tires: [
    {
      q: "Do you handle winter tire changeovers?",
      a: "Yes. We do seasonal changeovers, including winter tires, plus rotation, balancing and pressure checks.",
    },
  ],
  inspections: [
    {
      q: "I am buying a used vehicle. What do I get?",
      a: "A pre-purchase inspection and a clear explanation of anything we find, before you commit.",
    },
  ],
  "air-conditioning": [
    {
      q: "The air is only a little cool. Is that worth checking?",
      a: "Yes. A slow drop in cooling is a common sign of an A/C issue. We check performance and look for leaks.",
    },
  ],
  electrical: [
    {
      q: "What electrical work do you take on?",
      a: "Basic electrical diagnostics only: starting, charging, battery and lighting concerns. Tell us what is happening and we will say plainly whether it is something we can take on.",
    },
  ],
};

function toDetail(
  service: {
    id: string;
    name: string;
    tag: string;
    lead: string;
    covers: readonly string[];
    signs: readonly string[];
  },
): ServiceDetail {
  return {
    id: service.id,
    name: service.name,
    tag: service.tag,
    lead: service.lead,
    symptoms: service.signs,
    diagnosis: service.covers,
    fix: FIX_BY_ID[service.id],
    faqs: EXTRA_FAQ_BY_ID[service.id] ?? [],
  };
}

export const SERVICE_DETAILS: ServiceDetail[] = [
  ...SERVICES.map((service) => toDetail(service)),
  toDetail(ELECTRICAL_SERVICE),
];

export const ALL_SERVICE_OPTIONS = [
  ...SERVICES.map((service) => service.name),
  ELECTRICAL_SERVICE.name,
];
