import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Scroll to the first VISIBLE element matching `#id`.
 *
 * The page has a hidden `#static-content` div (for SEO bots) that contains
 * the same IDs as the React app. `getElementById` always returns the first
 * match in DOM order — which is the hidden element. We use `querySelectorAll`
 * and pick the first one that is actually rendered (offsetParent !== null).
 */
export function scrollToSection(id: string) {
  const candidates = document.querySelectorAll(`#${id}`);
  const el = Array.from(candidates).find(
    (e) => (e as HTMLElement).offsetParent !== null
  ) as HTMLElement | undefined;
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
