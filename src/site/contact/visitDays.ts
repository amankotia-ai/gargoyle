/* Days offered in the VisitPicker. Client only (it reads today's date), so call it from useEffect.
   Assumptions for the founder to confirm: visits Monday to Saturday, at least one day's notice. */

export interface VisitDay {
  iso: string;      // 2026-12-10
  dow: string;      // Thu
  num: number;      // 10
  label: string;    // Thursday 10 December
  disabled: boolean;
  reason?: string;  // why a day is disabled, read out in its accessible name
}

const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export const dayLabel = (d: Date) => `${LONG[d.getDay()]} ${d.getDate()} ${MON[d.getMonth()]}`;

/* Weeks of Monday to Saturday, starting with the week of the first day we can visit.
   padWeeks adds weeks whose days are all closed: on a phone the tray shows one week and the pager stops one
   week before the end (the behaviour assumes two in view), so one closed week lets the fourth week be reached. */
export function visitWeeks(today: Date, weeks = 4, noticeDays = 1, padWeeks = 0): VisitDay[][] {
  const t = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const earliest = new Date(t);
  earliest.setDate(t.getDate() + noticeDays);
  const start = new Date(earliest);
  if (start.getDay() === 0) start.setDate(start.getDate() + 1); // a Sunday rolls to Monday
  start.setDate(start.getDate() - (start.getDay() - 1)); // back to that week's Monday

  const out: VisitDay[][] = [];
  for (let w = 0; w < weeks + padWeeks; w++) {
    const week: VisitDay[] = [];
    for (let i = 0; i < 6; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + w * 7 + i);
      const tooSoon = d < earliest, pad = w >= weeks;
      week.push({
        iso: iso(d),
        dow: DOW[d.getDay()],
        num: d.getDate(),
        label: dayLabel(d),
        disabled: tooSoon || pad,
        reason: tooSoon ? 'too soon to visit' : pad ? 'not open for booking yet' : undefined,
      });
    }
    out.push(week);
  }
  return out;
}
