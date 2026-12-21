import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedProducts } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ProductCard } from "@/components/products/ProductCard";

export function FeaturedProducts() {
  const products = getFeaturedProducts();
  if (products.length === 0) return null;

  return (
    <Section>
      <Container>
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <h2 className="type-display-lg text-ink">Featured products</h2>
            <p className="type-body mt-2 text-body">Hardware and software we are shipping now.</p>
          </div>
          <Link
            href="/products"
            className="type-button hidden items-center gap-1 text-ink hover:underline hover:underline-offset-4 sm:inline-flex"
          >
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
