"use client";

import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface AccordionItem {
  id: string;
  title: ReactNode;
  content: ReactNode;
}

export function Accordion({
  items,
  openId,
  onToggle,
}: {
  items: AccordionItem[];
  openId: string | null;
  onToggle: (id: string) => void;
}) {
  return (
    <div className="divide-y divide-hairline overflow-hidden rounded-lg border border-hairline bg-surface">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="px-6">
            <button
              type="button"
              onClick={() => onToggle(item.id)}
              className="type-title-sm flex min-h-11 w-full items-center justify-between py-4 text-left text-ink"
              aria-expanded={isOpen}
            >
              {item.title}
              <ChevronDown
                className={cn(
                  "h-4 w-4 shrink-0 text-body transition-transform",
                  isOpen && "rotate-180",
                )}
              />
            </button>
            {isOpen && <div className="type-body pb-5 text-body">{item.content}</div>}
          </div>
        );
      })}
    </div>
  );
}
