import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getProducts, getProductBySlug } from '@/lib/products';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from '@/components/ui/table';

export async function generateStaticParams() {
  const products = getProducts();
  return products.map((product) => ({
    slug: product.slug,
  }));
}

type ProductPageProps = {
  params: {
    slug: string;
  };
};

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  const image = PlaceHolderImages.find((img) => img.id === product.imageId);

  return (
    <div className="container mx-auto py-12 md:py-20">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div className="relative aspect-video rounded-lg overflow-hidden shadow-lg">
          {image && (
            <Image
              src={image.imageUrl}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              data-ai-hint={image.imageHint}
            />
          )}
        </div>
        <div className="space-y-6">
          <Badge variant="secondary">{product.category}</Badge>
          <h1 className="text-4xl font-bold text-primary">{product.name}</h1>
          <p className="text-lg text-muted-foreground">
            {product.longDescription}
          </p>
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/contact">Request a Quote</Link>
          </Button>
        </div>
      </div>

      <div className="mt-16 md:mt-24 grid md:grid-cols-2 gap-12">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-primary">Specifications</h2>
          <div className="border rounded-lg overflow-hidden">
            <Table>
              <TableBody>
                {product.specifications.map((spec) => (
                  <TableRow key={spec.label}>
                    <TableCell className="font-semibold w-1/3">
                      {spec.label}
                    </TableCell>
                    <TableCell>{spec.value}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-primary">
            Common Applications
          </h2>
          <div className="flex flex-wrap gap-2">
            {product.applications.map((app) => (
              <Badge key={app} variant="outline">
                {app}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
