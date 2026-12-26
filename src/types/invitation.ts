export interface InvitationDetails {
  groom: string;
  groomSurname: string;
  bride: string;
  brideSurname: string;
  /** YYYY-MM-DD */
  date: string;
  /** 24-hour HH:MM, Sri Lanka time */
  startTime: string;
  endTime: string;
  venue: string;
  venueAddress: string;
  /** Optional Google Maps share link. Without it, a map search for the venue is used. */
  mapUrl: string;
  dressCode: string;
  /** Free text, e.g. "10th March 2027" */
  rsvpBy: string;
  phone: string;
}

/**
 * All wedding details live here. A date, time or venue left as "" is shown as
 * "to be announced"; other empty details are hidden.
 */
export const invitationData: InvitationDetails = {
  groom: "Bimsara",
  groomSurname: "Amarakoon",
  bride: "Gihani",
  brideSurname: "Rathnayaka",
  date: "2027-01-30",
  startTime: "18:30",
  endTime: "22:30",
  venue: "Sirimali Grand Meridian Hotel",
  venueAddress: "Narammala",
  mapUrl: "",
  dressCode: "",
  rsvpBy: "",
  phone: "0715280697",
};

// Dates are handled in UTC so every guest sees the same day in any time zone.
const parseDate = (date: string) => new Date(`${date}T00:00:00Z`);

const format = (date: Date, options: Intl.DateTimeFormatOptions) =>
  date.toLocaleDateString("en-GB", { ...options, timeZone: "UTC" });

const formatTime = (time: string) => {
  const [hours, minutes] = time.split(":");
  const h = Number(hours);
  return `${h % 12 || 12}.${minutes} ${h < 12 ? "AM" : "PM"}`;
};

export function dateLabel({ date }: InvitationDetails) {
  if (!date) return "Date to be announced";
  const d = parseDate(date);
  return `${format(d, { weekday: "long" })}, ${format(d, {
    day: "numeric",
    month: "long",
    year: "numeric",
  })}`;
}

export function timeLabel({ startTime, endTime }: InvitationDetails) {
  if (!startTime) return "Time to be announced";
  return endTime
    ? `${formatTime(startTime)} - ${formatTime(endTime)}`
    : formatTime(startTime);
}

export function venueLabel({ venue, venueAddress }: InvitationDetails) {
  if (!venue) return "Venue to be announced";
  return [venue, venueAddress].filter(Boolean).join("\n");
}

export function postmarkText({ groom, bride, date }: InvitationDetails) {
  const names = `${groom} & ${bride}`.toUpperCase();
  return date
    ? `${names} • ${date.split("-").reverse().join(".")} •`
    : `${names} • WEDDING •`;
}

/** Monday-first month grid containing the wedding day. */
export function calendarMonth({ date }: InvitationDetails) {
  if (!date) return null;
  const d = parseDate(date);
  const year = d.getUTCFullYear();
  const month = d.getUTCMonth();
  const leading = (new Date(Date.UTC(year, month, 1)).getUTCDay() + 6) % 7;
  const length = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const days: (number | null)[] = [
    ...Array<null>(leading).fill(null),
    ...Array.from({ length }, (_, i) => i + 1),
  ];
  return {
    title: format(d, { month: "long", year: "numeric" }),
    days,
    weddingDay: d.getUTCDate(),
  };
}

export function googleCalendarUrl(details: InvitationDetails) {
  const { groom, bride, date, startTime, endTime, venue, venueAddress } = details;
  if (!date || !startTime || !endTime) return null;
  const stamp = (time: string) =>
    `${date.replaceAll("-", "")}T${time.replace(":", "")}00`;
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${groom} & ${bride} Wedding`,
    dates: `${stamp(startTime)}/${stamp(endTime)}`,
    ctz: "Asia/Colombo",
    location: [venue, venueAddress].filter(Boolean).join(", "),
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}

export function googleMapsUrl({ venue, venueAddress, mapUrl }: InvitationDetails) {
  if (mapUrl) return mapUrl;
  if (!venue) return null;
  const params = new URLSearchParams({
    q: [venue, venueAddress].filter(Boolean).join(", "),
  });
  return `https://maps.google.com/?${params}`;
}
