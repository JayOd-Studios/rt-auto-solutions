/**
 * Free-licence photos from Pexels (Pexels License: free to use, no attribution
 * required). The owner's own photo (public/assets/hero-engine.jpg) stays as the
 * home hero and is not part of this list. Source list is in README.md.
 */
export type Photo = {
  src: string;
  alt: string;
  credit: string;
  source: string;
};

export const PHOTOS: Record<string, Photo> = {
  "service-diagnostics": {
    src: "/photos/service-diagnostics.jpg",
    alt: "A diagnostic tool connected to a car engine in the workshop",
    credit: "Daniel Andraski",
    source: "https://www.pexels.com/photo/mechanic-working-with-car-engine-13065692/",
  },
  "service-auto-repair": {
    src: "/photos/service-auto-repair.jpg",
    alt: "A mechanic's hands using a tool on a car engine",
    credit: "Anna Shvets",
    source: "https://www.pexels.com/photo/an-auto-mechanic-repairing-the-car-engine-4315572/",
  },
  "service-maintenance": {
    src: "/photos/service-maintenance.jpg",
    alt: "A mechanic checking the engine oil with a dipstick",
    credit: "Artem Podrez",
    source: "https://www.pexels.com/photo/a-mechanic-fixing-a-car-8985707/",
  },
  "service-brakes": {
    src: "/photos/service-brakes.jpg",
    alt: "A mechanic's hands working on a car brake disc",
    credit: "Gustavo Fring",
    source: "https://www.pexels.com/photo/a-person-fixing-a-car-6870300/",
  },
  "service-tires": {
    src: "/photos/service-tires.jpg",
    alt: "Gloved hands using a socket wrench on a car wheel",
    credit: "Erik Mclean",
    source: "https://www.pexels.com/photo/mechanic-adjusting-wheel-with-socket-wrench-41253544/",
  },
  "service-inspections": {
    src: "/photos/service-inspections.jpg",
    alt: "An SUV raised on a lift inside an auto repair shop",
    credit: "Artem Podrez",
    source: "https://www.pexels.com/photo/white-car-in-a-garage-for-check-up-8986138/",
  },
  "service-air-conditioning": {
    src: "/photos/service-air-conditioning.jpg",
    alt: "Close-up of a car dashboard air vent",
    credit: "Asm Arif",
    source: "https://www.pexels.com/photo/close-up-of-air-conditioning-in-car-7540410/",
  },
  "service-electrical": {
    src: "/photos/service-electrical.jpg",
    alt: "A car battery in the engine bay with charging cables attached",
    credit: "Julia Avamotive",
    source: "https://www.pexels.com/photo/car-battery-beside-an-engine-6473244/",
  },
  "shop-interior": {
    src: "/photos/shop-interior.jpg",
    alt: "Interior of a clean auto repair garage with a vehicle on a lift",
    credit: "Renee Razumov",
    source: "https://www.pexels.com/photo/modern-car-repair-garage-interior-view-33814732/",
  },
  "shop-lift": {
    src: "/photos/shop-lift.jpg",
    alt: "A vehicle raised on a lift in a bright repair shop",
    credit: "Renee Razumov",
    source: "https://www.pexels.com/photo/modern-car-repair-shop-interior-with-vehicle-33814736/",
  },
  "hands-engine": {
    src: "/photos/hands-engine.jpg",
    alt: "A mechanic's hands working on a car engine",
    credit: "Anna Shvets",
    source: "https://www.pexels.com/photo/an-auto-mechanic-repairing-the-car-engine-4315571/",
  },
  "engine-hands-close": {
    src: "/photos/engine-hands-close.jpg",
    alt: "Close-up of a mechanic's hands working under the hood",
    credit: "Anna Shvets",
    source: "https://www.pexels.com/photo/an-auto-mechanic-repairing-the-engine-of-a-car-4315573/",
  },
  "brake-disc": {
    src: "/photos/brake-disc.jpg",
    alt: "A gloved hand checking a brake disc with the wheel removed",
    credit: "agustin olmedo",
    source: "https://www.pexels.com/photo/automotive-brake-maintenance-in-workshop-30470930/",
  },
  "brake-caliper": {
    src: "/photos/brake-caliper.jpg",
    alt: "Close-up of a brake caliper and disc in a workshop",
    credit: "Erik Mclean",
    source: "https://www.pexels.com/photo/close-up-of-car-brake-caliper-and-disc-34277926/",
  },
  "tire-change": {
    src: "/photos/tire-change.jpg",
    alt: "Gloved hands changing a tire with a socket wrench",
    credit: "Erik Mclean",
    source: "https://www.pexels.com/photo/winter-tire-maintenance-with-socket-wrench-41253545/",
  },
  "wheel-close": {
    src: "/photos/wheel-close.jpg",
    alt: "A mechanic inspecting a car wheel in the shop",
    credit: "Artem Podrez",
    source: "https://www.pexels.com/photo/closeup-of-a-car-mechanic-changing-a-tire-8986147/",
  },
  "engine-bay": {
    src: "/photos/engine-bay.jpg",
    alt: "A hand wiping down an engine bay with a cloth",
    credit: "Sergey Meshkov",
    source: "https://www.pexels.com/photo/open-hood-of-a-car-8478228/",
  },
  "diagnostic-tool": {
    src: "/photos/diagnostic-tool.jpg",
    alt: "A diagnostic tool connected to a car engine",
    credit: "Daniel Andraski",
    source: "https://www.pexels.com/photo/mechanic-working-with-car-engine-13065692/",
  },
  "car-lift": {
    src: "/photos/car-lift.jpg",
    alt: "A car raised on a lift inside a repair shop",
    credit: "Artem Podrez",
    source: "https://www.pexels.com/photo/car-on-a-lifter-inside-a-garage-8985514/",
  },
  battery: {
    src: "/photos/battery.jpg",
    alt: "Close-up of a car battery and wrench in the engine bay",
    credit: "JS Leng",
    source: "https://www.pexels.com/photo/close-up-photo-of-car-s-battery-4374843/",
  },
};

/** Photo used for each service id (7 services + basic electrical). */
export const SERVICE_PHOTO: Record<string, string> = {
  diagnostics: "service-diagnostics",
  "auto-repair": "service-auto-repair",
  maintenance: "service-maintenance",
  brakes: "service-brakes",
  tires: "service-tires",
  inspections: "service-inspections",
  "air-conditioning": "service-air-conditioning",
  electrical: "service-electrical",
};
