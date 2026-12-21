import Image from "next/image";
import { home } from "@/lib/data";
import { Button } from "@/components/ui/Button";

export function Hero() {
  const { hero } = home;
  return (
    <section className="bg-canvas px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1200px] text-center">
        <p className="type-eyebrow text-body">{hero.eyebrow}</p>
        <h1 className="type-display-mega mx-auto mt-6 max-w-[24ch] text-balance text-ink">
          {hero.headline}
        </h1>
        <p className="type-body mx-auto mt-6 max-w-xl text-pretty text-body">{hero.subheadline}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href={hero.primaryCta.href} variant="accent" size="lg">
            {hero.primaryCta.label}
          </Button>
          <Button href={hero.secondaryCta.href} variant="outline" size="lg">
            {hero.secondaryCta.label}
          </Button>
        </div>
        {hero.image && (
          <div className="mt-16 overflow-hidden rounded-lg border border-hairline bg-surface">
            <div className="relative aspect-video bg-canvas-soft">
              <Image
                src={hero.image.src}
                alt={hero.image.alt}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
