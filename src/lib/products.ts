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
    name: 'Heavy-Duty Conveyor Belt',
    slug: 'heavy-duty-conveyor-belt',
    category: 'Conveyor Belts',
    description:
      'Engineered for maximum durability and strength in heavy-load applications like mining and construction.',
    longDescription:
      'Our Heavy-Duty Conveyor Belts are the backbone of many industrial operations. Constructed with a multi-ply fabric carcass, these belts offer exceptional impact resistance and a long service life. The high-quality rubber covers protect against abrasion, chemicals, and heat, ensuring reliable performance in the toughest conditions.',
    imageId: 'product-1',
    specifications: [
      { label: 'Material', value: 'Multi-ply synthetic fabric' },
      { label: 'Widths', value: 'Up to 2400mm' },
      { label: 'Colors', value: 'Black, Green' },
      { label: 'Tensile Strength', value: 'Up to 2500 N/mm' },
    ],
    applications: ['Mining', 'Cement Plants', 'Steel Mills', 'Quarries'],
  },
  {
    id: 2,
    name: 'Light-Duty Transmission Belt',
    slug: 'light-duty-transmission-belt',
    category: 'Transmission Belts',
    description:
      'Flexible and efficient belts for power transmission in textile machinery, food processing, and packaging.',
    longDescription:
      'Designed for high-speed and low-power applications, our Light-Duty Transmission Belts offer excellent flexibility and energy efficiency. The thin, lightweight construction minimizes energy loss, while the durable materials ensure consistent power delivery and a long operational lifespan with minimal maintenance.',
    imageId: 'product-2',
    specifications: [
      { label: 'Material', value: 'Polyester/Nylon blend' },
      { label: 'Widths', value: '10mm to 300mm' },
      { label: 'Colors', value: 'White, Blue, Transparent' },
      { label: 'Thickness', value: '0.8mm to 2.5mm' },
    ],
    applications: [
      'Textile Industry',
      'Food Processing',
      'Packaging Machines',
      'Printing & Paper Industry',
    ],
  },
  {
    id: 3,
    name: 'Woven Fabric Straps',
    slug: 'woven-fabric-straps',
    category: 'Specialty Belts',
    description:
      'Versatile and strong woven straps for lifting, lashing, and load-securing applications.',
    longDescription:
      'Our Woven Fabric Straps are manufactured from high-tenacity polyester yarns, providing a high strength-to-weight ratio. They are an excellent alternative to steel strapping, offering safety and ease of use. These straps are weather-resistant and maintain tension over time, securing your cargo effectively.',
    imageId: 'product-3',
    specifications: [
      { label: 'Material', value: 'High-tenacity Polyester' },
      { label: 'Widths', value: '25mm to 100mm' },
      { label: 'Colors', value: 'Orange, Yellow, White' },
      { label: 'Breaking Strength', value: 'Up to 10,000 kgf' },
    ],
    applications: ['Logistics', 'Cargo Securing', 'Lifting Slings', 'Towing'],
  },
  {
    id: 4,
    name: 'Heat-Resistant Belt',
    slug: 'heat-resistant-belt',
    category: 'Conveyor Belts',
    description:
      'Specialized belts capable of handling materials at high temperatures, ideal for foundries and chemical plants.',
    longDescription:
      'National Fabrico\'s Heat-Resistant Belts are designed to convey hot materials at temperatures up to 200°C. Using special rubber compounds and heat-resistant fabrics like EPDM, these belts prevent damage and degradation from high heat, ensuring operational continuity in challenging industrial environments.',
    imageId: 'product-4',
    specifications: [
      { label: 'Material', value: 'EPDM/SBR Rubber Compound' },
      { label: 'Temperature Resistance', value: 'Up to 200°C (392°F)' },
      { label: 'Colors', value: 'Black' },
      { label: 'Cover Grade', value: 'T1, T2, T3' },
    ],
    applications: [
      'Foundries',
      'Chemical Plants',
      'Cement Industry',
      'Glass Manufacturing',
    ],
  },
  {
    id: 5,
    name: 'Nylon Lifting Slings',
    slug: 'nylon-lifting-slings',
    category: 'Specialty Belts',
    description:
      'Strong, lightweight, and flexible slings for safely lifting and moving heavy or delicate loads.',
    longDescription:
      'Our Nylon Lifting Slings are designed to provide a safe and secure way to lift valuable loads. The soft, flexible nylon material conforms to the shape of the load, preventing scratches and damage. Each sling is color-coded for capacity and comes with reinforced eyes for durability and safety.',
    imageId: 'product-5',
    specifications: [
      { label: 'Material', value: 'High-strength Nylon Webbing' },
      { label: 'Load Capacity', value: 'Up to 20 tons' },
      { label: 'Safety Factor', value: '7:1' },
      { label: 'Types', value: 'Eye-to-Eye, Endless, Multi-leg' },
    ],
    applications: [
      'Construction Sites',
      'Manufacturing',
      'Warehousing',
      'Marine & Shipping',
    ],
  },
  {
    id: 6,
    name: 'Food-Grade PVC Belt',
    slug: 'food-grade-pvc-belt',
    category: 'Conveyor Belts',
    description:
      'Hygienic and easy-to-clean belts that meet FDA standards for direct contact with food products.',
    longDescription:
      'Ensure the safety and hygiene of your food processing line with our Food-Grade PVC Belts. These belts are non-toxic, oil-resistant, and prevent bacterial growth. The smooth surface is easy to clean and maintain, making them perfect for handling everything from baked goods to raw produce.',
    imageId: 'product-6',
    specifications: [
      { label: 'Material', value: 'Food-grade Polyvinyl Chloride (PVC)' },
      { label: 'Compliance', value: 'FDA, EU 10/2011' },
      { label: 'Colors', value: 'White, Blue' },
      { label: 'Operating Temperature', value: '-10°C to +80°C' },
    ],
    applications: [
      'Bakeries',
      'Meat & Poultry Processing',
      'Fruit & Vegetable Handling',
      'Pharmaceuticals',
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
