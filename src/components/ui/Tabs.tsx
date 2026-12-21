"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface Tab {
  id: string;
  label: ReactNode;
}

export function Tabs({
  tabs,
  activeId,
  onChange,
}: {
  tabs: Tab[];
  activeId: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1 border-b border-hairline" role="tablist">
      {tabs.map((tab) => {
        const selected = activeId === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(tab.id)}
            className={cn(
              "type-nav relative min-h-11 px-3 text-body transition-colors hover:text-ink",
              selected && "text-ink",
            )}
          >
            {tab.label}
            {selected && <span className="absolute inset-x-3 bottom-0 h-px bg-ink" />}
          </button>
        );
      })}
    </div>
  );
}
