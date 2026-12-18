export const SHOP_TIME_ZONE = "America/St_Johns";

const OPEN_MINUTES = 9 * 60; // 9:00 AM
const CLOSE_MINUTES = 18 * 60; // 6:00 PM

const WEEKDAY_INDEX: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export type StJohnsParts = {
  /** 0 = Sunday … 6 = Saturday, in Newfoundland time */
  dayIndex: number;
  /** Minutes since midnight, in Newfoundland time */
  minutes: number;
};

export type OpenState = StJohnsParts & {
  open: boolean;
  /** "Open now" or "Closed" */
  label: string;
  /** e.g. "Closes at 6:00 PM" or "Opens Monday at 9:00 AM" */
  detail: string;
};

/** Read the current weekday and time in America/St_Johns, whatever the visitor's time zone is. */
export function getStJohnsParts(date: Date = new Date()): StJohnsParts {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: SHOP_TIME_ZONE,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);

  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";

  const dayIndex = WEEKDAY_INDEX[get("weekday")] ?? 0;
  const hour = Number.parseInt(get("hour"), 10) || 0;
  const minute = Number.parseInt(get("minute"), 10) || 0;

  return { dayIndex, minutes: hour * 60 + minute };
}

/** Open Monday to Friday, 9:00 AM to 6:00 PM Newfoundland time. */
export function getOpenState(date: Date = new Date()): OpenState {
  const { dayIndex, minutes } = getStJohnsParts(date);
  const isWeekday = dayIndex >= 1 && dayIndex <= 5;

  if (isWeekday && minutes >= OPEN_MINUTES && minutes < CLOSE_MINUTES) {
    return {
      open: true,
      label: "Open now",
      detail: "Closes at 6:00 PM",
      dayIndex,
      minutes,
    };
  }

  if (isWeekday && minutes < OPEN_MINUTES) {
    return {
      open: false,
      label: "Closed",
      detail: "Opens today at 9:00 AM",
      dayIndex,
      minutes,
    };
  }

  for (let step = 1; step <= 7; step += 1) {
    const nextDay = (dayIndex + step) % 7;
    if (nextDay >= 1 && nextDay <= 5) {
      return {
        open: false,
        label: "Closed",
        detail:
          step === 1
            ? "Opens tomorrow at 9:00 AM"
            : `Opens ${DAY_NAMES[nextDay]} at 9:00 AM`,
        dayIndex,
        minutes,
      };
    }
  }

  return {
    open: false,
    label: "Closed",
    detail: "Opens Monday at 9:00 AM",
    dayIndex,
    minutes,
  };
}
