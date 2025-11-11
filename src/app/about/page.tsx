import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Target, Eye, Gem } from 'lucide-react';

const aboutImage = PlaceHolderImages.find((img) => img.id === 'about-us-main');

const values = [
  {
    icon: <Gem className="h-8 w-8 text-primary" />,
    title: 'Quality',
    description: 'We are relentless in our pursuit of perfection, ensuring every product that leaves our facility meets the highest standards of quality and performance.',
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-handshake text-primary"><path d="M11 17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5"/><path d="M7 17v-6"/><path d="M13 5a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-5"/><path d="M17 5v6"/></svg>,
    title: 'Integrity',
    description: 'We conduct our business with unwavering integrity, fostering trust and transparency with our clients, partners, and employees.',
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-lightbulb text-primary"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 9 2c0 1.3.5 2.6 1.5 3.5.7.8 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>,
    title: 'Innovation',
    description: 'We embrace innovation, constantly exploring new technologies and processes to deliver cutting-edge solutions that drive our clients\' success.',
  },
]

export default function AboutPage() {
  return (
    <>
      <section className="bg-primary text-primary-foreground py-16 md:py-20">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold">
            About National Fabrico
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-primary-foreground/80">
            Pioneering the future of fabric belt manufacturing with passion and precision.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-primary">Our Story</h2>
            <p className="text-muted-foreground">
              Founded in 1995, National Fabrico started as a small workshop with a grand vision: to produce the most reliable and efficient fabric belts in the industry. Fueled by a passion for engineering and a commitment to our customers, we have grown into a nationally recognized manufacturer.
            </p>
            <p className="text-muted-foreground">
              Over the years, we've expanded our capabilities, invested in state-of-the-art technology, and built a team of dedicated experts. Our journey is a testament to our resilience and our unwavering focus on quality. Today, we serve a diverse range of industries, from heavy mining to delicate food processing, providing solutions that power progress.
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
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-4 p-8 rounded-lg border">
                <Target className="h-10 w-10 text-accent" />
                <h3 className="text-2xl font-bold text-primary">Our Mission</h3>
                <p className="text-muted-foreground">To empower industries by providing superior fabric belt solutions that enhance efficiency, ensure reliability, and drive success. We are committed to innovation, quality, and building lasting partnerships with our clients.</p>
            </div>
             <div className="space-y-4 p-8 rounded-lg border">
                <Eye className="h-10 w-10 text-accent" />
                <h3 className="text-2xl font-bold text-primary">Our Vision</h3>
                <p className="text-muted-foreground">To be the undisputed industry leader in fabric belt manufacturing, recognized globally for our innovative products, exceptional service, and commitment to sustainability and excellence in all that we do.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold text-primary mb-4">Our Core Values</h2>
          <p className="max-w-2xl mx-auto text-muted-foreground mb-12">
            The principles that guide our every action and decision.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {values.map((value) => (
              <Card key={value.title}>
                 <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                  {value.icon}
                  <CardTitle>{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
