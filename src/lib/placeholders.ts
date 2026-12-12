import { portfolio } from "../data/portfolio";

export function isBracketed(value: string): boolean {
  return value.includes("[") && value.includes("]");
}

/** Values that still use the sample links shipped with the site. */
export function isKnownPlaceholder(value: string): boolean {
  if (isBracketed(value)) return true;
  return (
    value.includes("example.com") ||
    value.includes("your-username") ||
    value.includes("resume-placeholder")
  );
}

export function showPlaceholderChip(value?: string): boolean {
  // A missing value marks a whole unfinished block, which follows the global flag.
  // A value that is still a placeholder stays marked even after the flag is turned off.
  if (value === undefined) return portfolio.display.showPlaceholders;
  return isKnownPlaceholder(value);
}

/** Bracketed impact lines disappear once placeholder chrome is turned off. */
export function visibleMeasuredImpact(value: string): string | null {
  if (!isBracketed(value)) return value;
  if (!portfolio.display.showPlaceholders) return null;
  return value;
}

export function showExperienceEntry(placeholder: boolean): boolean {
  if (!placeholder) return true;
  return portfolio.display.showPlaceholders;
}
