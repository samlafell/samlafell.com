const year = (ym: string) => ym.slice(0, 4);

/** "2024 — 2026", "2023", or "2026 — now" from YYYY-MM dates. */
export function yearRange(start: string, end?: string): string {
  if (!end) return `${year(start)} — now`;
  return year(start) === year(end) ? year(start) : `${year(start)} — ${year(end)}`;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "Oct 2025" from YYYY-MM or YYYY-MM-DD. */
export function monthYear(date: string): string {
  const [y, m] = date.split('-');
  return `${MONTHS[Number(m) - 1]} ${y}`;
}
