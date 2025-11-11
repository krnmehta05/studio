import { PlaceHolderImages } from './placeholder-images';

export type Specification = {
  label: string;
  value: string;
};

export type Product = {
  id: number;
  name: string;
  slug: string;
  category: string;
  description: string;
  longDescription: string;
  imageId: string;
  specifications: Specification[];
  applications: string[];
};

const products: Product[] = [
  {
    id: 1,
    name: 'Seatbelt Webbing',
    slug: 'seatbelt-webbing',
    category: 'Automotive',
    description:
      'High-tensile strength webbing designed for automotive safety restraints, meeting rigorous international standards.',
    longDescription:
      'Our premier seatbelt webbing is engineered for maximum safety and durability. Manufactured using high-tenacity polyester yarns, it provides superior resistance to abrasion and UV degradation. It meets all global safety standards, ensuring reliability and performance for passenger vehicles.',
    imageId: 'product-1',
    specifications: [
      { label: 'Material', value: 'High-Tenacity Polyester' },
      { label: 'Widths', value: '46mm, 48mm, 50mm' },
      { label: 'Colors', value: 'Black, Grey, Beige, Custom Colors' },
      { label: 'Breaking Strength', value: 'Over 26 kN' },
    ],
    applications: ['Car Seatbelts', 'Child Safety Seats', 'Racing Harnesses', 'Vehicle Straps'],
  },
  {
    id: 2,
    name: 'Bag & Luggage Straps',
    slug: 'bag-luggage-straps',
    category: 'Bags & Accessories',
    description:
      'Durable and stylish polypropylene and nylon webbing for school bags, sports bags, and travel luggage.',
    longDescription:
      'Our versatile webbing for bags and luggage combines strength with aesthetic appeal. Available in a wide variety of colors, weaves, and widths, it is the perfect choice for backpack straps, duffel bag handles, and luggage compression straps. It is lightweight, water-resistant, and built to withstand daily wear and tear.',
    imageId: 'product-2',
    specifications: [
      { label: 'Material', value: 'Polypropylene (PP), Nylon' },
      { label: 'Widths', value: '20mm to 75mm' },
      { label: 'Weaves', value: 'Plain, Twill, Herringbone' },
      { label: 'Finishes', value: 'Matte, Glossy, Textured' },
    ],
    applications: [
      'School Bags',
      'Sports Bags',
      'Travel Luggage',
      'Handbags',
    ],
  },
  {
    id: 3,
    name: 'Fashion & Waist Belts',
    slug: 'fashion-waist-belts',
    category: 'Apparel',
    description:
      'A wide range of elastic and non-elastic woven fabrics for fashion belts, waistbands, and apparel trim.',
    longDescription:
      'Elevate your apparel line with our high-quality woven fabrics for belts and accessories. From sturdy cotton webbing for casual belts to intricate jacquard elastics for statement pieces, we provide materials that offer comfort, durability, and style. Our products are fully customizable to match your design vision.',
    imageId: 'product-3',
    specifications: [
      { label: 'Material', value: 'Cotton, Polyester, Elastic Blends' },
      { label: 'Widths', value: '15mm to 60mm' },
      { label: 'Colors', value: 'Full Pantone Matching Available' },
      { label: 'Features', value: 'Elastic, Non-Elastic, Printed, Jacquard' },
    ],
    applications: ['Waist Belts', 'Apparel Trim', 'Suspenders', 'Military Belts'],
  },
  {
    id: 4,
    name: 'Pet Leashes & Collars',
    slug: 'pet-leashes-collars',
    category: 'Specialty',
    description:
      'Soft yet incredibly strong webbing for comfortable and secure pet leashes, collars, and harnesses.',
    longDescription:
      'Safety and comfort are paramount in our webbing for pet products. We use soft-touch nylon and polyester that is gentle on an animal\'s skin and coat, while providing the tensile strength needed for security and control. Our webbing is available in vibrant colors and is resistant to fading and fraying.',
    imageId: 'product-4',
    specifications: [
      { label: 'Material', value: 'Nylon, Polyester' },
      { label: 'Widths', value: '10mm to 40mm' },
      { label: 'Colors', value: 'Vibrant and Classic Colors' },
      { label: 'Breaking Strength', value: 'Up to 1,200 kgf' },
    ],
    applications: [
      'Dog Leashes',
      'Pet Collars',
      'Animal Harnesses',
      'Equestrian Tack',
    ],
  },
  {
    id: 5,
    name: 'Footwear Components',
    slug: 'footwear-components',
    category: 'Apparel',
    description:
      'Specialized narrow fabrics and tapes used for shoe straps, bindings, and decorative elements in footwear.',
    longDescription:
      'We supply the footwear industry with a range of durable and functional narrow fabrics. Our products are used for everything from sandal straps and boot pulls to reinforcing seams and creating decorative accents. These materials are engineered to withstand the flexion and abrasion of daily use.',
    imageId: 'product-5',
    specifications: [
      { label: 'Material', value: 'Nylon, Polyester, Cotton' },
      { label: 'Features', value: 'High Abrasion Resistance, Flexibility' },
      { label: 'Widths', value: '5mm to 30mm' },
      { label: 'Applications', value: 'Straps, Heel Loops, Trim' },
    ],
    applications: [
      'Sandals & Flip-Flops',
      'Athletic Shoes',
      'Boots',
      'Formal Footwear',
    ],
  },
  {
    id: 6,
    name: 'Safety & Industrial Fabrics',
    slug: 'safety-industrial-fabrics',
    category: 'Safety',
    description:
      'High-visibility and flame-retardant webbing for safety jackets, harnesses, and industrial applications.',
    longDescription:
      'Our safety-focused fabrics are designed for high-performance in critical applications. This includes fluorescent, high-visibility webbing for safety vests and flame-retardant materials for industrial workwear. These products are rigorously tested to meet safety certifications for various industries.',
    imageId: 'product-6',
    specifications: [
      { label: 'Material', value: 'Polyester, Aramid Fibers' },
      { label: 'Features', value: 'High-Visibility, Flame-Retardant' },
      { label: 'Compliance', value: 'ANSI/ISEA, EN ISO 20471' },
      { label: 'Applications', value: 'Lifting Slings, Safety Harnesses, Vests' },
    ],
    applications: [
      'Safety Jackets',
      'Fall Protection Harnesses',
      'Industrial Slings',
      'Cargo Lashing',
    ],
  },
];

export const getProducts = (): Product[] => {
  return products.map((p) => {
    const image = PlaceHolderImages.find((img) => img.id === p.imageId);
    return { ...p, image: image?.imageUrl || '' };
  });
};

export const getFeaturedProducts = (count: number): Product[] => {
  return getProducts().slice(0, count);
};

export const getProductBySlug = (slug: string): Product | undefined => {
  return getProducts().find((p) => p.slug === slug);
};
