"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { navigation } from "@/lib/data";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink hover:bg-canvas-soft"
        aria-label="Toggle menu"
        aria-expanded={open}
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>
      {open && (
        <div className="absolute inset-x-0 top-16 z-50 border-b border-hairline bg-canvas px-4 py-4">
          <nav className="flex flex-col" aria-label="Mobile">
            {navigation.header.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="type-nav flex h-11 items-center rounded-md px-3 text-ink hover:bg-canvas-soft"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={navigation.headerCta.href}
              onClick={() => setOpen(false)}
              className="type-button mt-3 inline-flex h-11 items-center justify-center rounded-md bg-primary text-on-primary hover:bg-primary-active"
            >
              {navigation.headerCta.label}
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
}
