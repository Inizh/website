import { home } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export function ProcessSteps() {
  return (
    <Section>
      <Container>
        <div className="mb-12 max-w-2xl">
          <h2 className="type-display-lg text-ink">How we work</h2>
          <p className="type-body mt-3 text-body">
            A simple process that keeps projects moving and stakeholders informed.
          </p>
        </div>
        <ol className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
          {home.process.map((step) => (
            <li key={step.step} className="bg-surface p-6">
              <p className="type-eyebrow text-body">{String(step.step).padStart(2, "0")}</p>
              <h3 className="type-display-sm mt-4 text-ink">{step.title}</h3>
              <p className="type-body-sm mt-2 text-body">{step.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
