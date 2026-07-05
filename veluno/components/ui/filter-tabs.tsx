"use client";

import { cn } from "@/lib/utils";

interface FilterTabsProps {
  options: string[];
  active: string;
  onChange: (value: string) => void;
}

export function FilterTabs({ options, active, onChange }: FilterTabsProps) {
  return (
    <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by concern">
      {options.map((option) => (
        <button
          key={option}
          role="tab"
          aria-selected={active === option}
          onClick={() => onChange(option)}
          className={cn(
            "rounded-pill border px-4 py-2 text-xs font-medium transition-colors",
            active === option
              ? "border-ink bg-ink text-cream"
              : "border-ink/15 bg-transparent text-ink hover:border-ink/40"
          )}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
