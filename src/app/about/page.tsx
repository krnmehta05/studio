import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Target, Eye, Gem, Star } from 'lucide-react';

const aboutImage = PlaceHolderImages.find((img) => img.id === 'about-us-main');

const expertise = [
    "Polypropylene Multifilament Yarn (Twisted)",
    "Wide Polypropylene Multifilament Yarn (Intermingled/Flat)",
    "Polypropylene Multifilament Yarn (Air Textured)",
    "Polypropylene Multifilament Yarn (Multiply Twisted)",
    "Narrow Woven Fabrics / Webbings"
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-primary text-primary-foreground py-16 md:py-20">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold">
            About National Fabrico
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-primary-foreground/80">
            A front-runner in manufacturing Polypropylene Multifilament Yarn and Narrow Woven Fabrics since 1975.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-primary">Our Story</h2>
            <p className="text-muted-foreground">
                National Fabrics is a front-runner in the manufacturing of Polypropylene Multifilament Yarn (PPMF) and Narrow Woven Fabrics/Webbings, established in 1975. We proudly manufacture our products in-house and have also partnered with leading Indian-based companies. Our advanced machinery, along with superior manufacturing capabilities, enables us to handle multiple requirements of both international and domestic clients.
            </p>
            <p className="text-muted-foreground">
              The National Group is a well-known industrial corporation with extensive experience in producing travelling and schooling products. Our parent company has been active since 1975, maintaining a legacy of innovation and quality. National Fabrics continues to focus on expanding, developing, and exceeding the expectations of its customers through continuous improvement in technology, quality, and service. The company has also expanded its business into the manufacturing of PPNF Yarn, ranging from 250D to 1200D, with a production capacity of 100 tonnes per month.
            </p>
          </div>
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
        </div>
      </section>
      
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto text-center">
            <h2 className="text-3xl font-bold text-primary mb-4">Our Expertise</h2>
            <p className="max-w-2xl mx-auto text-muted-foreground mb-12">
                We specialize in a wide range of high-quality yarn and fabric products.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
                {expertise.map((item) => (
                    <Card key={item} className="bg-background">
                        <CardContent className="p-4 flex items-center gap-4">
                            <Star className="h-6 w-6 text-accent" />
                            <p className="font-semibold">{item}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
      </section>

       <section className="py-16 md:py-24">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-4 p-8 rounded-lg border">
                <Target className="h-10 w-10 text-accent" />
                <h3 className="text-2xl font-bold text-primary">Our Mission</h3>
                <p className="text-muted-foreground">We have successfully achieved our mission of increasing our production capacity from 2,000 tons per annum to 6,000 tons per annum of PPMF yarn. Since 1975, our mission has been to provide the best-quality PPMF yarn and narrow woven fabrics, while continuously investing in projects to enhance yarn tenacity and outperform global competitors. Our Quality Mission is to maintain the highest levels of quality control and customer satisfaction. We are committed to never compromising on quality or fundamental standards, even amid intense market competition.</p>
            </div>
             <div className="space-y-4 p-8 rounded-lg border">
                <Eye className="h-10 w-10 text-accent" />
                <h3 className="text-2xl font-bold text-primary">Our Vision</h3>
                <p className="text-muted-foreground">Our vision is to be a world leader in manufacturing and exporting superior-quality, high-tenacity industrial yarns and narrow woven fabrics, along with a wide range of related products and services. We strive to establish a company that is recognized globally for its growth, development, and commitment to both clients and employees. We pledge to continually improve and maintain our high standards of honesty, quality, technology, products, and services in alignment with international market trends.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
