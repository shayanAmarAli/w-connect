"use client";

import { Select } from "@base-ui/react/select";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

// Styled replacement for <select>: a native popup is drawn by the OS and can't follow the design.
// Figma has no open-menu state, so the popup reuses the input-field tokens (card, border, radius, shadow).
export function FormSelect({
  id,
  name,
  options,
  defaultValue = options[0],
  className,
  popupClassName,
  icon,
  "aria-label": ariaLabel,
}: {
  id?: string;
  name: string;
  options: readonly string[];
  defaultValue?: string;
  className?: string;
  popupClassName?: string;
  icon?: React.ReactNode;
  "aria-label"?: string;
}) {
  return (
    <Select.Root name={name} defaultValue={defaultValue}>
      <Select.Trigger id={id} aria-label={ariaLabel} className={cn("flex w-full cursor-pointer items-center justify-between gap-2 text-left", className)}>
        <Select.Value className="min-w-0 truncate" />
        {icon && <Select.Icon className="pointer-events-none shrink-0">{icon}</Select.Icon>}
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner alignItemWithTrigger={false} sideOffset={6} className="z-50 outline-none">
          <Select.Popup className={cn("max-w-(--available-width) min-w-(--anchor-width) rounded-xl border border-border bg-card p-1 text-foreground shadow-md outline-none", popupClassName)}>
            <Select.List className="max-h-[min(var(--available-height),18rem)] overflow-y-auto">
              {options.map((o) => (
                <Select.Item
                  key={o}
                  value={o}
                  className="flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm outline-none select-none data-highlighted:bg-accent data-selected:font-semibold data-selected:text-primary"
                >
                  <Select.ItemText>{o}</Select.ItemText>
                  <Select.ItemIndicator>
                    <Check aria-hidden className="size-4" />
                  </Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );
}
