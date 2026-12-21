import Image from "next/image";
import { home } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card, CardContent } from "@/components/ui/Card";

export function Testimonials() {
  if (home.testimonials.length === 0) return null;
  return (
    <Section>
      <Container>
        <h2 className="type-display-lg mb-12 text-ink">What people say</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {home.testimonials.map((t) => (
            <Card key={`${t.author}-${t.company}`}>
              <CardContent className="flex h-full flex-col">
                <blockquote className="type-body flex-1 text-body">“{t.quote}”</blockquote>
                <div className="mt-6 flex items-center gap-3">
                  {t.avatar && (
                    <div className="relative h-10 w-10 overflow-hidden rounded-full border border-hairline bg-canvas-soft">
                      <Image src={t.avatar} alt="" fill className="object-cover" />
                    </div>
                  )}
                  <div>
                    <div className="type-title-sm text-ink">{t.author}</div>
                    <div className="type-caption text-body">
                      {t.role}, {t.company}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
