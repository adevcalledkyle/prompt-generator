const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

function ordinalSuffix(day: number): string {
  if (day % 100 >= 11 && day % 100 <= 13) {
    return 'th';
  }
  switch (day % 10) {
    case 1:
      return 'st';
    case 2:
      return 'nd';
    case 3:
      return 'rd';
    default:
      return 'th';
  }
}

export function formatDurationLabel(durationSeconds: number): string {
  if (durationSeconds < 60) {
    return `${durationSeconds} sec`;
  }
  const minutes = Math.round(durationSeconds / 60);
  return `${minutes}min`;
}

/** e.g. "Sunday, June 21st" */
export function formatDateHeading(isoDatetime: string): string {
  const date = new Date(isoDatetime);
  const day = date.getDate();
  return `${WEEKDAYS[date.getDay()]}, ${MONTHS[date.getMonth()]} ${day}${ordinalSuffix(day)}`;
}

/** Groups logs that fall on the same calendar day, independent of time-of-day */
export function dateGroupKey(isoDatetime: string): string {
  const date = new Date(isoDatetime);
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}
