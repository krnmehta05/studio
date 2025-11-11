import Link from 'next/link';
import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import { Logo } from '@/components/icons';

const socialLinks = [
  { icon: <Facebook />, href: '#', name: 'Facebook' },
  { icon: <Twitter />, href: '#', name: 'Twitter' },
  { icon: <Linkedin />, href: '#', name: 'LinkedIn' },
  { icon: <Instagram />, href: '#', name: 'Instagram' },
];

export function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <Logo className="h-10 w-10 text-primary" />
              <span className="font-headline text-xl font-bold text-primary">
                National Fabrico
              </span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              Weaving high-quality narrow fabrics for the automotive, apparel, and accessory industries.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground tracking-wider uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-base text-muted-foreground hover:text-primary"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="text-base text-muted-foreground hover:text-primary"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-base text-muted-foreground hover:text-primary"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground tracking-wider uppercase">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-2 text-muted-foreground">
              <li className="text-base">R.K. Industrial zone 9, Plot no 1</li>
              <li className="text-base">Wankaner State Highway, Ranpur, District Rajkot, Gujarat - 360023</li>
              <li className="text-base">
                Email: nationalfabrico13@gmail.com
              </li>
              <li className="text-base">Phone: 8000093213</li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground tracking-wider uppercase">
              Follow Us
            </h3>
            <div className="mt-4 flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="text-muted-foreground hover:text-primary"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 text-center">
          <p className="text-base text-muted-foreground">
            &copy; {new Date().getFullYear()} National Fabrico. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
