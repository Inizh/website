import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/types";
import { getCategoryLabel, productsData } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const statusLabel = product.status.replace("-", " ");
  const category = getCategoryLabel(productsData.categories, product.category);

  return (
    <Link
      href={`/products/${product.slug}`}
      className="block h-full rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
    >
      <Card className="h-full overflow-hidden">
        <div className="relative aspect-video overflow-hidden bg-canvas-soft">
          <Image
            src={product.image.src}
            alt={product.image.alt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 560px"
          />
        </div>
        <CardContent className="flex h-full flex-col">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Badge variant="outline">{category}</Badge>
            <Badge>{statusLabel}</Badge>
          </div>
          <h3 className="type-title-md text-ink">{product.name}</h3>
          <p className="type-body-sm mt-2 text-body">{product.summary}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {product.tags.slice(0, 3).map((tag) => (
              <li key={tag}>
                <Badge>{tag}</Badge>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </Link>
  );
}
