import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Scroll to the first VISIBLE element matching `#id`.
 *
 * The page has a sr-only `#static-content` div (for SEO/GEO bots) that
 * contains the same section IDs as the React app. `getElementById` always
 * returns the first DOM match — which is the hidden static one.
 *
 * We use `querySelectorAll` and pick the first element whose bounding rect
 * has meaningful width (> 50px). Elements inside the sr-only container are
 * clipped to 1px × 1px and have a near-zero bounding rect, while real React
 * sections span the full viewport width.
 *
 * Note: `offsetParent !== null` is NOT sufficient here because sr-only uses
 * `position:absolute` — children still have a non-null offsetParent.
 */
export function scrollToSection(id: string) {
  const candidates = document.querySelectorAll(`#${id}`);
  const el = Array.from(candidates).find(
    (e) => (e as HTMLElement).getBoundingClientRect().width > 50
  ) as HTMLElement | undefined;
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
