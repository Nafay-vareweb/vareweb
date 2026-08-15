// Shift-date and punctuality logic for an overnight 8pm-5am PKT shift.
//
// Pakistan Standard Time is a fixed UTC+5 offset year-round (no DST), so
// timezone-correct math here is just fixed-offset arithmetic: shift a Date
// forward 5 hours and read its UTC components as if they were PKT
// wall-clock components. This is correct regardless of what timezone the
// Node process itself happens to run in — never use `Date.getHours()` (or
// any other local-timezone accessor) in this file, that reads the SERVER's
// timezone, not Pakistan's, and was the root cause of a real bug here.

export const SHIFT_START_HOUR_PKT = 20; // 8:00 PM PKT
export const SHIFT_END_HOUR_PKT = 5; // 5:00 AM PKT (next calendar day)
export const LATE_GRACE_MINUTES = 15;

const PK_OFFSET_MS = 5 * 60 * 60 * 1000; // UTC+5, no DST

// Noon is the cutoff for "which shift does this moment belong to": it sits
// well after the ~5am shift end and well before the 8pm shift start, so it
// can never misclassify a genuine check-in on either side of the window.
const SHIFT_DATE_CUTOFF_HOUR = 12;

function toPakistanShifted(date: Date): Date {
  return new Date(date.getTime() + PK_OFFSET_MS);
}

// Decided once, at check-in. Check-out must never call this again — it
// naturally happens after midnight, on the next calendar date. Returned as
// a real UTC Date anchored at noon UTC on the PKT calendar date (not
// midnight) so that serializing it for the DB driver can never roll it back
// to the previous day.
export function computeShiftDate(now: Date): Date {
  const pk = toPakistanShifted(now);
  let year = pk.getUTCFullYear();
  let month = pk.getUTCMonth();
  let day = pk.getUTCDate();
  if (pk.getUTCHours() < SHIFT_DATE_CUTOFF_HOUR) {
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
export function computeAttendanceStatus(checkInAt: Date, shiftDate: Date): 'PRESENT' | 'LATE' {
  // shiftDate is noon UTC on the PKT calendar date; 8:00 PM PKT on that date
  // = 15:00 UTC (PKT is UTC+5, no DST).
  const shiftStartUtc = new Date(
    Date.UTC(shiftDate.getUTCFullYear(), shiftDate.getUTCMonth(), shiftDate.getUTCDate(), 15, 0, 0, 0)
  );
  const graceMs = LATE_GRACE_MINUTES * 60 * 1000;
  return checkInAt.getTime() > shiftStartUtc.getTime() + graceMs ? 'LATE' : 'PRESENT';
}

// Evaluated per-checkout: was this particular checkout before 5:00 AM PKT?
// Simple and literal by design — not trying to infer whether the employee
// came back later in the same shift date.
export function isCheckoutEarly(checkOutAt: Date, shiftDate: Date): boolean {
  // 5:00 AM PKT on the day AFTER shiftDate = 00:00 UTC on shiftDate + 1
  // (shift end is on the calendar day after the shift started).
  const shiftEndUtc = new Date(
    Date.UTC(shiftDate.getUTCFullYear(), shiftDate.getUTCMonth(), shiftDate.getUTCDate() + 1, 0, 0, 0, 0)
  );
  return checkOutAt.getTime() < shiftEndUtc.getTime();
}
