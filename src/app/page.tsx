import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  CheckCircle,
  Cog,
  ShieldCheck,
  Palette,
  Car,
  ShoppingBag,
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
    title: 'Superior Quality',
    description:
      'We use premium yarns and advanced weaving technology to produce fabrics that meet the highest standards of quality.',
  },
  {
    icon: <Palette className="h-10 w-10 text-primary" />,
    title: 'Extensive Customization',
    description:
      "From color and width to weave and finish, we offer tailored solutions to perfectly match your product's design.",
  },
  {
    icon: <ShieldCheck className="h-10 w-10 text-primary" />,
    title: 'Proven Durability',
    description:
      'Our webbing is engineered for exceptional strength and longevity, ensuring reliability in every application.',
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
            Weaving Strength and Style
          </h1>
          <p className="max-w-2xl text-lg md:text-xl text-gray-200">
            National Fabrico is a premier manufacturer of high-quality fabric belts for automotive, fashion, luggage, and safety industries.
          </p>
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/products">
              Discover Our Fabrics <ArrowRight className="ml-2" />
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
              The Fabric of Innovation
            </h2>
            <p className="text-lg text-muted-foreground">
             National Fabrico is a leader in the narrow woven fabrics industry. Our journey is one of continuous innovation, commitment to quality, and a deep understanding of our customers' diverse needs across the globe.
            </p>
            <p className="text-muted-foreground">
              We combine state-of-the-art technology with decades of expertise to produce webbing that delivers performance, safety, and style.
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
            Explore a selection of our versatile narrow woven fabrics, engineered for excellence in a variety of applications.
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
            Our dedication to quality, innovation, and customer satisfaction makes us the ideal partner for your fabric needs.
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
       <section className="py-16 md:py-24">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold text-primary mb-4">Serving Diverse Industries</h2>
           <p className="max-w-2xl mx-auto text-muted-foreground mb-12">
            Our products are trusted by leading brands in a wide range of sectors.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center text-muted-foreground">
            <div className="flex flex-col items-center gap-2">
              <Car className="h-12 w-12 text-primary"/>
              <span className="font-semibold">Automotive</span>
            </div>
             <div className="flex flex-col items-center gap-2">
              <ShoppingBag className="h-12 w-12 text-primary"/>
              <span className="font-semibold">Bags & Luggage</span>
            </div>
             <div className="flex flex-col items-center gap-2">
               <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shirt text-primary"><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>
              <span className="font-semibold">Apparel</span>
            </div>
             <div className="flex flex-col items-center gap-2">
              <ShieldCheck className="h-12 w-12 text-primary"/>
              <span className="font-semibold">Safety & Industrial</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
