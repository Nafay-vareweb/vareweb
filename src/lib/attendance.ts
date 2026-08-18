// Shift-date and punctuality logic for an overnight PKT shift. The shift
// duration is a fixed 9h for everyone; only the START hour is
// admin-configurable per employee (Employee.shiftStartHour, PKT, null = the
// site default below). Lives outside lib/server/ (unlike most of this
// project's HR helpers) because it's pure date math with no server-only
// dependency, and formatShiftWindow is needed by client components
// (EmployeeForm, portal dashboard/profile) — same reasoning as src/lib/roles.ts.
//
// Pakistan Standard Time is a fixed UTC+5 offset year-round (no DST), so
// timezone-correct math here is just fixed-offset arithmetic. This is
// correct regardless of what timezone the Node process itself runs in —
// never use `Date.getHours()` (or any other local-timezone accessor) in
// this file, that reads the SERVER's timezone, not Pakistan's, and was the
// root cause of a real bug here.

export const DEFAULT_SHIFT_START_HOUR_PKT = 20; // 8:00 PM PKT
export const SHIFT_DURATION_HOURS = 9;
export const LATE_GRACE_MINUTES = 15;

const PK_OFFSET_MS = 5 * 60 * 60 * 1000; // UTC+5, no DST

function toPakistanShifted(date: Date): Date {
  return new Date(date.getTime() + PK_OFFSET_MS);
}

// Converts a PKT wall-clock hour occurring on a given PKT calendar date
// (shiftDate, itself anchored at noon UTC — see computeShiftDate) into the
// real UTC instant. Relies on Date.UTC's normal negative-hour/day-rollover
// carrying (e.g. hour -2 correctly rolls back to the previous day) rather
// than hand-rolled branching — the same normalization this file already
// leaned on for shiftDate +/- 1 day.
function pktHourOnShiftDateToUtc(shiftDate: Date, pktHour: number): Date {
  return new Date(
    Date.UTC(shiftDate.getUTCFullYear(), shiftDate.getUTCMonth(), shiftDate.getUTCDate(), pktHour - 5, 0, 0, 0)
  );
}

// Decided once, at check-in. Check-out must never call this again — it
// naturally happens after midnight, on the next calendar date. Returned as
// a real UTC Date anchored at noon UTC on the PKT calendar date (not
// midnight) so that serializing it for the DB driver can never roll it back
// to the previous day.
export function computeShiftDate(now: Date, shiftStartHour: number = DEFAULT_SHIFT_START_HOUR_PKT): Date {
  // The cutoff for "which shift does this moment belong to" sits in the
  // middle of the gap between shifts. Duration is fixed at 9h, so the gap is
  // always exactly 15h regardless of the configured start hour — "7 hours
  // after shift end" always lands safely mid-gap. For the site default
  // (start=20, end=5) this works out to exactly noon, the original
  // hardcoded value, so employees left on the default see byte-identical
  // behavior to before this became configurable.
  const shiftEndHour = (shiftStartHour + SHIFT_DURATION_HOURS) % 24;
  const cutoffHour = (shiftEndHour + 7) % 24;

  const pk = toPakistanShifted(now);
  let year = pk.getUTCFullYear();
  let month = pk.getUTCMonth();
  let day = pk.getUTCDate();
  if (pk.getUTCHours() < cutoffHour) {
    const shifted = new Date(Date.UTC(year, month, day - 1));
    year = shifted.getUTCFullYear();
    month = shifted.getUTCMonth();
    day = shifted.getUTCDate();
  }
  return new Date(Date.UTC(year, month, day, 12, 0, 0, 0));
}

// Only meaningful for the FIRST session of a shift date — callers must
// check for that themselves (a later same-day session is always PRESENT,
// since returning from an errand isn't "arriving late").
export function computeAttendanceStatus(
  checkInAt: Date,
  shiftDate: Date,
  shiftStartHour: number = DEFAULT_SHIFT_START_HOUR_PKT
): 'PRESENT' | 'LATE' {
  const shiftStartUtc = pktHourOnShiftDateToUtc(shiftDate, shiftStartHour);
  const graceMs = LATE_GRACE_MINUTES * 60 * 1000;
  return checkInAt.getTime() > shiftStartUtc.getTime() + graceMs ? 'LATE' : 'PRESENT';
}

// Evaluated per-checkout: was this particular checkout before the shift's
// end boundary (shiftStartHour + 9h)? Simple and literal by design — not
// trying to infer whether the employee came back later in the same shift
// date. Shift end is derived by adding the fixed duration directly to the
// start instant (real millisecond arithmetic), which is correct for any
// configured start hour without needing separate day-rollover handling.
export function isCheckoutEarly(
  checkOutAt: Date,
  shiftDate: Date,
  shiftStartHour: number = DEFAULT_SHIFT_START_HOUR_PKT
): boolean {
  const shiftStartUtc = pktHourOnShiftDateToUtc(shiftDate, shiftStartHour);
  const shiftEndUtc = new Date(shiftStartUtc.getTime() + SHIFT_DURATION_HOURS * 60 * 60 * 1000);
  return checkOutAt.getTime() < shiftEndUtc.getTime();
}

// Display helper for "8:00 PM - 5:00 AM" style windows, shared by the
// portal dashboard/profile and the admin employee form/detail page.
export function formatShiftWindow(shiftStartHour: number = DEFAULT_SHIFT_START_HOUR_PKT): string {
  const shiftEndHour = (shiftStartHour + SHIFT_DURATION_HOURS) % 24;
  const fmt = (h: number) => {
    const period = h < 12 ? 'AM' : 'PM';
    const hour12 = h % 12 === 0 ? 12 : h % 12;
    return `${hour12}:00 ${period}`;
  };
  return `${fmt(shiftStartHour)} – ${fmt(shiftEndHour)}`;
}
