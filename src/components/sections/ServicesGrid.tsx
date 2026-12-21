import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { home } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";

export function ServicesGrid() {
  return (
    <Section>
      <Container>
        <div className="mb-12 max-w-2xl">
          <h2 className="type-display-lg text-ink">What we do</h2>
          <p className="type-body mt-3 text-body">
            Software and IoT are our focus. Games are where we play and experiment.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {home.services.map((service) => (
            <Card key={service.id}>
              <CardContent className="flex h-full flex-col">
                <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-md border border-hairline bg-canvas-soft text-ink">
                  <Icon name={service.icon} className="h-5 w-5" />
                </div>
                <h3 className="type-title-md text-ink">{service.title}</h3>
                <p className="type-body mt-2 flex-1 text-body">{service.description}</p>
                <ul className="mt-4 space-y-1">
                  {service.features.map((feature) => (
                    <li key={feature} className="type-body-sm text-body">
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href={service.href}
                  className="type-button mt-6 inline-flex items-center gap-1 text-ink hover:underline hover:underline-offset-4"
                >
                  Learn more <ArrowRight className="h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
