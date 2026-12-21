import Link from "next/link";
import Image from "next/image";
import { site, navigation } from "@/lib/data";
import { Icon } from "@/components/ui/Icon";

export function Footer() {
  const year = new Date().getFullYear();
  const copyright = site.footer.copyright.replace("{year}", String(year));

  return (
    <footer className="border-t border-hairline bg-canvas text-body">
      <div className="mx-auto max-w-[1200px] px-6 py-16 md:px-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" aria-label={`${site.name} home`}>
              <Image
                src={site.logo.dark}
                alt={site.logo.alt}
                width={120}
                height={32}
                className="hidden h-8 w-auto dark:block"
              />
              <Image
                src={site.logo.light}
                alt={site.logo.alt}
                width={120}
                height={32}
                className="block h-8 w-auto dark:hidden"
              />
            </Link>
            <p className="type-body-sm max-w-xs text-body">{site.tagline}</p>
          </div>
          {navigation.footerColumns.map((column) => (
            <div key={column.title}>
              <h2 className="type-title-sm mb-4 text-ink">{column.title}</h2>
              <ul className="space-y-2">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="type-body-sm text-body hover:text-ink">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-hairline pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="type-body-sm text-body">{copyright}</p>
          <ul className="flex flex-wrap gap-x-4 gap-y-2">
            {site.footer.legalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="type-body-sm text-body hover:text-ink">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex gap-1">
            {site.social.map((link) => (
              <a
                key={link.platform}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.platform}
                className="inline-flex h-11 w-11 items-center justify-center rounded-md text-body hover:bg-canvas-soft hover:text-ink"
              >
                <Icon name={link.platform} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
