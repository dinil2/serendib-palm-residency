/**
 * Formats Sri Lankan Rupees cleanly: e.g. 14500 -> "LKR 14,500"
 */
export function formatLkr(amount: number): string {
  return `LKR ${amount.toLocaleString('en-LK')}`;
}

/**
 * Returns today's date in YYYY-MM-DD local format for native date inputs.
 */
export function getTodayIsoDate(): string {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  const local = new Date(now.getTime() - offset * 60_000);
  return local.toISOString().split('T')[0] ?? '';
}

/**
 * Adds N days to a YYYY-MM-DD date string.
 */
export function addDaysIsoDate(baseIso: string, days: number): string {
  const date = new Date(`${baseIso}T00:00:00`);
  if (Number.isNaN(date.getTime())) return getTodayIsoDate();
  date.setDate(date.getDate() + days);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Calculates number of nights between two YYYY-MM-DD strings.
 */
export function diffNights(checkIn: string, checkOut: string): number {
  const start = new Date(`${checkIn}T00:00:00`).getTime();
  const end = new Date(`${checkOut}T00:00:00`).getTime();
  if (Number.isNaN(start) || Number.isNaN(end)) return 0;
  return Math.round((end - start) / 86_400_000);
}
