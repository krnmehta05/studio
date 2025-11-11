import Image from 'next/image';
import { Mail, Phone, MapPin } from 'lucide-react';
import { ContactForm } from '@/components/contact-form';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const contactImage = PlaceHolderImages.find((img) => img.id === 'contact-hero');

export default function ContactPage() {
  return (
    <>
      <section className="relative h-[40vh] flex items-center justify-center text-center text-white">
        {contactImage && (
          <Image
            src={contactImage.imageUrl}
            alt={contactImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={contactImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 px-4">
          <h1 className="text-4xl md:text-5xl font-bold">Get in Touch</h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto">
            We're here to help. Contact us for custom orders, quotes, or technical support.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <h2 className="text-3xl font-bold text-primary">
                Contact Information
              </h2>
              <p className="text-muted-foreground">
                Have a question or need a custom quote for your project? Reach out to us through any of the methods below, or use the form, and our expert team will get back to you promptly.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="mt-1 flex-shrink-0">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">Our Address</h3>
                    <p className="text-muted-foreground">
                      National Fabrico, R.K. Industrial zone 9, Plot no 1, Kuvadva-Wankaner State Highway, Ranpur, District Rajkot, Gujarat - 360023
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="mt-1 flex-shrink-0">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">Email Us</h3>
                    <a
                      href="mailto:nationalfabrico13@gmail.com"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      nationalfabrico13@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="mt-1 flex-shrink-0">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">Call Us</h3>
                    <a
                      href="tel:+918000093213"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      +91 8000093213
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card p-8 rounded-lg shadow-lg">
              <h2 className="text-3xl font-bold text-primary mb-6">
                Send us a Message
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
