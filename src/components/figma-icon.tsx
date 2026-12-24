import "server-only";
import icons from "@/content/figma-icons.json";
import { cn } from "@/lib/utils";

// Renders the exact SVG Figma exported for a given icon layer (docs/figma-extract/icons-by-layer.json).
// Server-only so the icon table never ships to the browser; the markup is our own design export, not user input.
const table = icons as { map: Record<string, number>; svgs: string[] };

export function FigmaIcon({ id, className }: { id: string; className?: string }) {
  const svg = table.svgs[table.map[id]];
  if (svg === undefined) throw new Error(`No Figma icon for layer ${id}`);
  return <span aria-hidden className={cn("inline-flex shrink-0", className)} dangerouslySetInnerHTML={{ __html: svg }} />;
}
