/**
 * Date formatting, done by hand.
 *
 * ── Why not toLocaleDateString ───────────────────────────────────────────
 * Because it is not deterministic across runtimes, and that broke the site.
 *
 * The journal tiles called `toLocaleDateString("en-IN", { month: "short" })`.
 * Node's ICU renders that as **"18 Sept 2026"**; WebKit's renders it as
 * **"18 Sep 2026"**. One extra letter — enough that the server HTML and the
 * client's first render disagreed, React raised a hydration mismatch
 * (error #418), and **regenerated the entire tree on the client**.
 *
 * That regeneration is what actually broke the cold open on iPhone: an inline
 * script set `data-intro` on <html> during HTML parsing, React then rebuilt the
 * element's attributes from its own props while recovering, and the flag was
 * dropped. The intro then could not tell that the visitor had asked for reduced
 * motion, so it skipped that check and scroll-locked the page behind an overlay
 * the stylesheet was hiding. The visible symptom was a frozen, blank page.
 *
 * Formatting the date from a fixed table removes the mismatch, because every
 * runtime now produces the same string by construction.
 *
 * ── Why the dates are parsed, not passed to new Date ─────────────────────
 * `new Date("2026-09-18")` is parsed as UTC midnight, so `getDate()` in any
 * timezone behind UTC returns the 17th. These helpers read the y/m/d straight
 * out of the string, so a post dated the 18th reads as the 18th everywhere.
 */

const SHORT = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const LONG = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

type Ymd = { y: number; m: number; d: number };

/** Read y/m/d out of an ISO date or datetime string without touching timezones. */
function ymd(iso: string): Ymd | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
  return { y, m: mo, d };
}

/** "18 Sep 2026" — the journal tile and list format. */
export function formatDay(iso: string): string {
  const p = ymd(iso);
  if (!p) return iso;
  return `${p.d} ${SHORT[p.m - 1]} ${p.y}`;
}

/** "18 September 2026" — the article header, spelled out. */
export function formatDayLong(iso: string): string {
  const p = ymd(iso);
  if (!p) return iso;
  return `${p.d} ${LONG[p.m - 1]} ${p.y}`;
}

/** "18 Sep 2026, 3:45 pm" — for a timestamp. Local time, still deterministic. */
export function formatStamp(at: number): string {
  const d = new Date(at);
  if (Number.isNaN(d.getTime())) return "—";
  const h24 = d.getHours();
  const h = h24 % 12 === 0 ? 12 : h24 % 12;
  const mm = String(d.getMinutes()).padStart(2, "0");
  return `${d.getDate()} ${SHORT[d.getMonth()]} ${d.getFullYear()}, ${h}:${mm} ${
    h24 < 12 ? "am" : "pm"
  }`;
}
