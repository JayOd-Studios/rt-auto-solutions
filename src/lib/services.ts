export type Service = {
  id: string;
  name: string;
  /** Short line shown under the service name in the list row */
  tag: string;
  /** One-sentence overview used in the expanded row */
  lead: string;
  /** What the service covers */
  covers: string[];
  /** Signs you may need it */
  signs: string[];
};

export const SERVICES: Service[] = [
  {
    id: "diagnostics",
    name: "Vehicle Diagnostics",
    tag: "Warning lights · Engine issues · Performance problems",
    lead: "We find out what is really going on before anyone starts replacing parts.",
    covers: [
      "Warning lights, including check engine and other dashboard alerts",
      "Engine issues and performance problems",
      "Fault-code reading and testing to find the cause, not just the symptom",
      "Basic electrical diagnostics for starting, charging, battery and lighting concerns",
    ],
    signs: [
      "A warning light is on or flashing",
      "The engine runs rough, idles strangely or hesitates",
      "The car is hard to start or will not start",
      "A sudden drop in power or fuel economy",
    ],
  },
  {
    id: "auto-repair",
    name: "Auto Repair",
    tag: "Strange noises · Warning lights · Performance problems",
    lead: "From an odd noise to a warning light, we diagnose it, explain it and fix it.",
    covers: [
      "Repairs for strange noises, warning lights and performance problems",
      "All makes and models",
      "The problem and the repair are explained before work starts",
      "Basic electrical diagnostics when the issue may be electrical",
    ],
    signs: [
      "Knocking, squealing, grinding or rattling",
      "Stalling, hard starting or rough running",
      "Leaks, smoke or a burning smell",
      "A warning light that stays on",
    ],
  },
  {
    id: "maintenance",
    name: "Preventative Maintenance",
    tag: "Oil changes · Routine maintenance",
    lead: "Routine care that keeps small problems small and keeps you moving.",
    covers: [
      "Oil and filter changes",
      "Routine maintenance checks",
      "Fluid, belt, hose and battery checks",
      "A walk-around check before a road trip or a Newfoundland winter",
    ],
    signs: [
      "Your oil change is due",
      "A maintenance reminder light is on",
      "You just bought a used vehicle",
      "You are getting ready for a road trip or winter",
    ],
  },
  {
    id: "brakes",
    name: "Brakes",
    tag: "Pads · Rotors · Pedal feel",
    lead: "Your brakes are not a place to wait and see. We check them and tell you what they need.",
    covers: [
      "Brake inspection with the wheels off",
      "Brake pad and rotor checks",
      "Repairs for noise, vibration or a soft pedal",
      "Brake fluid level check",
    ],
    signs: [
      "Squealing, grinding or scraping when you stop",
      "The pedal feels soft, spongy or sinks",
      "The car pulls to one side or shakes when braking",
      "Stopping takes longer than it used to",
    ],
  },
  {
    id: "tires",
    name: "Tires",
    tag: "Changeovers · Rotation · Pressure",
    lead: "Grip and safety for every season, from winter changeovers to a shake in the wheel.",
    covers: [
      "Tire inspection for wear and damage",
      "Seasonal tire changeovers, including winter tires",
      "Tire rotation and balancing",
      "Tire pressure checks",
    ],
    signs: [
      "It is time to switch to winter or summer tires",
      "The steering wheel shakes or the car pulls",
      "A tire keeps losing pressure",
      "The tread looks worn or uneven",
    ],
  },
  {
    id: "inspections",
    name: "Inspections",
    tag: "Pre-purchase · Pre-trip · Peace of mind",
    lead: "Know what you are buying, or what your vehicle needs, before you commit.",
    covers: [
      "Pre-purchase inspections before you buy a used vehicle",
      "Pre-trip checks before a long drive",
      "General vehicle inspections",
      "A clear explanation of anything we find",
    ],
    signs: [
      "You are about to buy a used vehicle",
      "You are planning a long road trip",
      "You want to know what your vehicle needs",
      "You want peace of mind before winter",
    ],
  },
  {
    id: "air-conditioning",
    name: "Air Conditioning",
    tag: "Weak cooling · Warm air · Odour",
    lead: "Cold air when you need it, without a runaround.",
    covers: [
      "A/C performance check",
      "Inspection for leaks and other A/C issues",
      "Service to get the cold air back",
      "All makes and models",
    ],
    signs: [
      "The air is not as cold as it used to be",
      "Warm air comes out when you turn on the A/C",
      "A musty smell when the A/C runs",
      "The A/C makes unusual noises or cycles often",
    ],
  },
];

export const SERVICE_NAMES = SERVICES.map((service) => service.name);

/** Basic electrical diagnostics is offered as its own quote option and work card. */
export const ELECTRICAL_SERVICE = {
  id: "electrical",
  name: "Basic Electrical Diagnostics",
  tag: "Starting · Charging · Battery · Lighting",
  lead: "Basic electrical checks for starting, charging, battery and lighting concerns. Electrical work is limited to basic diagnostics only.",
  covers: [
    "Starting and charging concerns",
    "Battery and lighting checks",
    "Basic electrical diagnostics only",
    "A plain answer on whether the job is something we can take on",
  ],
  signs: [
    "The car will not start or is slow to crank",
    "The battery light stays on",
    "Lights flicker or dim",
    "Something electrical is not working as it should",
  ],
} as const;

/** Every option in the quote form's service dropdown. */
export const SERVICE_OPTIONS = [...SERVICE_NAMES, ELECTRICAL_SERVICE.name];
