import { home } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function FinalCta() {
  return (
    <section className="bg-canvas px-4 py-24 text-center sm:px-6">
      <Container>
        <h2 className="type-display-lg mx-auto max-w-[18ch] text-balance text-ink">
          {home.finalCta.headline}
        </h2>
        <p className="type-body mx-auto mt-4 max-w-xl text-pretty text-body">
          {home.finalCta.description}
        </p>
        <div className="mt-8">
          <Button href={home.finalCta.cta.href} variant="accent" size="lg">
            {home.finalCta.cta.label}
          </Button>
        </div>
      </Container>
    </section>
  );
}
