import Image from "next/image";
import { home } from "@/lib/data";
import { Container } from "@/components/ui/Container";

export function ClientLogos() {
  if (home.clients.length === 0) return null;
  return (
    <section className="border-y border-hairline py-16" aria-label="Clients">
      <Container>
        <p className="type-eyebrow mb-8 text-center text-body">Trusted by</p>
        <ul className="flex flex-wrap items-center justify-center gap-10">
          {home.clients.map((client) => (
            <li key={client.name} className="relative h-8 w-32 opacity-80 grayscale dark:invert">
              <Image src={client.logo} alt={client.name} fill className="object-contain" />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
