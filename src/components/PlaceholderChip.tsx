import { showPlaceholderChip } from "../lib/placeholders";

type PlaceholderChipProps = {
  value?: string;
};

export function PlaceholderChip({ value }: PlaceholderChipProps) {
  if (!showPlaceholderChip(value)) return null;
  return <span className="placeholder-chip">Placeholder</span>;
}
