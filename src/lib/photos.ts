/**
 * Stock photos from Pexels (Pexels License: free to use, no attribution required).
 *
 * These are secondary texture only. They are NOT photos of the RT Auto Solutions
 * shop, team or customer jobs, and they are never captioned as such. Captions
 * describe the subject only. Photos with readable plates, logos or people facing
 * the camera were dropped from the previous set.
 *
 * The owner's own photo (public/assets/hero-engine.jpg) is the home hero and is
 * not part of this list. The real photo shoot list is in README.md.
 */
export type Photo = {
  src: string;
  alt: string;
  /** Subject-only caption. Never says "our shop" or "our work". */
  caption: string;
  credit: string;
  source: string;
};

export const PHOTOS: Record<string, Photo> = {
  "engine-bay": {
    src: "/photos/engine-bay.jpg",
    alt: "An open engine bay with a wipe-down cloth in hand",
    caption: "Engine bay",
    credit: "Sergey Meshkov",
    source: "https://www.pexels.com/photo/open-hood-of-a-car-8478228/",
  },
  "hands-engine": {
    src: "/photos/hands-engine.jpg",
    alt: "Hands working at an engine air box",
    caption: "Engine work",
    credit: "Anna Shvets",
    source: "https://www.pexels.com/photo/an-auto-mechanic-repairing-the-car-engine-4315571/",
  },
  "service-maintenance": {
    src: "/photos/service-maintenance.jpg",
    alt: "A technician checking engine oil with a dipstick",
    caption: "Oil level check",
    credit: "Artem Podrez",
    source: "https://www.pexels.com/photo/a-mechanic-fixing-a-car-8985707/",
  },
  "brake-disc": {
    src: "/photos/brake-disc.jpg",
    alt: "A gloved hand checking a brake disc with the wheel removed",
    caption: "Brake disc and caliper",
    credit: "agustin olmedo",
    source: "https://www.pexels.com/photo/automotive-brake-maintenance-in-workshop-30470930/",
  },
  "brake-caliper": {
    src: "/photos/brake-caliper.jpg",
    alt: "Close-up of a brake caliper and disc",
    caption: "Brake caliper",
    credit: "Erik Mclean",
    source: "https://www.pexels.com/photo/close-up-of-car-brake-caliper-and-disc-34277926/",
  },
  "tire-change": {
    src: "/photos/tire-change.jpg",
    alt: "Gloved hands tightening a wheel with a socket wrench",
    caption: "Wheel fastener check",
    credit: "Erik Mclean",
    source: "https://www.pexels.com/photo/winter-tire-maintenance-with-socket-wrench-41253545/",
  },
  "service-brakes": {
    src: "/photos/service-brakes.jpg",
    alt: "A brake disc with the wheel removed during a check",
    caption: "Brake and wheel check",
    credit: "Gustavo Fring",
    source: "https://www.pexels.com/photo/a-person-fixing-a-car-6870300/",
  },
  "service-air-conditioning": {
    src: "/photos/service-air-conditioning.jpg",
    alt: "A dashboard air vent",
    caption: "Dashboard air vent",
    credit: "Asm Arif",
    source: "https://www.pexels.com/photo/close-up-of-air-conditioning-in-car-7540410/",
  },
};

/** Secondary photo for each service id. Electrical has none (no clean stock photo). */
export const SERVICE_PHOTO: Record<string, string> = {
  diagnostics: "engine-bay",
  "auto-repair": "hands-engine",
  maintenance: "service-maintenance",
  brakes: "brake-disc",
  tires: "tire-change",
  inspections: "service-brakes",
  "air-conditioning": "service-air-conditioning",
};
