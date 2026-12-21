import Link from "next/link";
import Image from "next/image";
import { navigation, site } from "@/lib/data";
import { ThemeToggle } from "./ThemeToggle";
import { MobileNav } from "./MobileNav";
import { Button } from "@/components/ui/Button";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-canvas">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center" aria-label={`${site.name} home`}>
          <Image
            src={site.logo.dark}
            alt={site.logo.alt}
            width={120}
            height={32}
            className="hidden h-8 w-auto dark:block"
            priority
          />
          <Image
            src={site.logo.light}
            alt={site.logo.alt}
            width={120}
            height={32}
            className="block h-8 w-auto dark:hidden"
            priority
          />
        </Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {navigation.header.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="type-nav inline-flex h-10 items-center rounded-md px-3 text-ink hover:underline hover:underline-offset-4"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button href={navigation.headerCta.href} variant="accent" className="hidden md:inline-flex">
            {navigation.headerCta.label}
          </Button>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
