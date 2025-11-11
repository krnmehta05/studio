import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  CheckCircle,
  Cog,
  ShieldCheck,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ProductCard } from '@/components/product-card';
import { getFeaturedProducts } from '@/lib/products';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-bg');
const aboutImage = PlaceHolderImages.find((img) => img.id === 'about-us-home');

const features = [
  {
    icon: <Award className="h-10 w-10 text-primary" />,
    title: 'Unmatched Quality',
    description:
      'We use only the finest materials and manufacturing processes to ensure superior quality and performance.',
  },
  {
    icon: <ShieldCheck className="h-10 w-10 text-primary" />,
    title: 'Proven Durability',
    description:
      'Our fabric belts are engineered for longevity and resilience, even in the most demanding environments.',
  },
  {
    icon: <Cog className="h-10 w-10 text-primary" />,
    title: 'Custom Solutions',
    description:
      "We offer tailored solutions to meet your specific needs, providing belts in various sizes, materials, and colors.",
  },
];

export default function Home() {
  const featuredProducts = getFeaturedProducts(3);

  return (
    <div className="flex flex-col">
      <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center text-center text-white">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex flex-col items-center gap-6 px-4">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-shadow-lg">
            Excellence in Every Thread
          </h1>
          <p className="max-w-2xl text-lg md:text-xl text-gray-200">
            National Fabrico is a leading manufacturer of high-performance
            fabric belts, trusted by industries nationwide for quality and
            reliability.
          </p>
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/products">
              Explore Our Products <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      <section id="about" className="py-16 md:py-24 bg-card">
        <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-video rounded-lg overflow-hidden shadow-lg">
            {aboutImage && (
              <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                fill
                className="object-cover"
                data-ai-hint={aboutImage.imageHint}
              />
            )}
          </div>
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-primary">
              Decades of Manufacturing Excellence
            </h2>
            <p className="text-lg text-muted-foreground">
              Since our inception, National Fabrico has been dedicated to the art and science of fabric belt manufacturing. Our journey is one of continuous innovation, commitment to quality, and a deep understanding of our customers' needs.
            </p>
            <p className="text-muted-foreground">
              We combine traditional craftsmanship with modern technology to produce belts that are not just components, but critical assets to your operations.
            </p>
            <Button asChild variant="outline">
              <Link href="/about">
                Learn More About Us <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      
      <section id="products" className="py-16 md:py-24">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold text-primary mb-4">
            Our Featured Products
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground mb-12">
            Discover a selection of our most popular and versatile fabric belts, designed for a wide range of applications.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <Button asChild size="lg" className="mt-12">
            <Link href="/products">
              View All Products <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      <section id="why-us" className="py-16 md:py-24 bg-card">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold text-primary mb-4">
            Why Choose National Fabrico?
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground mb-12">
            Our commitment to excellence sets us apart. We deliver products and partnerships you can rely on.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {features.map((feature, index) => (
              <Card key={index} className="flex flex-col items-start p-6">
                <CardHeader className="p-0 mb-4">{feature.icon}</CardHeader>
                <CardTitle className="mb-2 text-xl">{feature.title}</CardTitle>
                <CardContent className="p-0 text-muted-foreground">
                  {feature.description}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
