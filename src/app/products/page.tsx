import { Suspense } from "react";
import { getProducts, productsData } from "@/lib/data";
import { createMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ProductList } from "@/components/products/ProductList";

export const metadata = createMetadata({
  title: productsData.seo.title,
  description: productsData.seo.description,
  path: "/products",
});

export default function ProductsPage() {
  const products = getProducts();

  return (
    <Section>
      <Container>
        <header className="mx-auto mb-16 max-w-3xl text-center">
          <h1 className="type-display-mega text-balance text-ink">{productsData.seo.title}</h1>
          <p className="type-body mx-auto mt-4 max-w-xl text-pretty text-body">
            {productsData.seo.description}
          </p>
        </header>
        <Suspense
          fallback={<p className="type-body py-12 text-center text-body">Loading products...</p>}
        >
          <ProductList products={products} />
        </Suspense>
      </Container>
    </Section>
  );
}
