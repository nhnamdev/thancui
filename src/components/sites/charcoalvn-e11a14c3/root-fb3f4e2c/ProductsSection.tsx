'use client';

import Image from 'next/image';
import Link from 'next/link';

interface ProductCard {
  title: string;
  image: string;
  href: string;
}

const products: ProductCard[] = [
  {
    title: 'Wood Charcoal',
    image: '/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/product_wood_charcoal.png',
    href: '/wood-charcoal/',
  },
  {
    title: 'Sawdust Charcoal',
    image: '/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/product_sawdust_charcoal.jpg',
    href: '/sawdust-charcoal-1638/',
  },
  {
    title: 'Coconut Charcoal Briquettes',
    image: '/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/product_coconut_charcoal.png',
    href: '/coconut-charcoal-briquettes/',
  },
  {
    title: 'Binchotan - White Charcoal',
    image: '/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/product_binchotan_charcoal.jpg',
    href: '/binchotan-white-charcoal/',
  },
  {
    title: 'Household Biomass Fuel',
    image: '/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/product_biomass_fuel.png',
    href: '/household-biomass-fuel/',
  },
  {
    title: 'Bbq Grills & Accessories',
    image: '/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/product_grill_accessories.png',
    href: '/bbq-grills-accessories/',
  },
];

export default function ProductsSection() {
  return (
    <section className="bg-white py-[80px] font-sans border-b border-[#eee]">
      <div className="grid-container">
        {/* Header Title with Rule */}
        <div className="flex items-center gap-[15px] mb-[50px] uppercase font-bold text-[20px] md:text-[24px] text-[#151515]">
          <span className="tracking-widest min-w-max">Our Products</span>
          <div className="h-[2px] bg-[#ddd] flex-grow"></div>
        </div>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[30px]">
          {products.map((p, idx) => (
            <div key={idx} className="flex flex-col border border-[#f0f0f0] rounded-sm overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
              {/* Image Container with Zoom */}
              <Link href={p.href} className="relative block aspect-[3/2] overflow-hidden group">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                />
                {/* Semi-transparent dark overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300"></div>
              </Link>

              {/* Content Panel */}
              <div className="p-[20px] flex flex-col items-center text-center justify-between flex-grow">
                <h2 className="text-[18px] md:text-[20px] font-bold text-[#151515] mb-[15px] hover:text-[#dd3333] transition-colors">
                  <Link href={p.href}>{p.title}</Link>
                </h2>
                <Link
                  href={p.href}
                  className="inline-flex items-center justify-center border-2 border-black hover:bg-black hover:text-white text-black px-[20px] py-[8px] text-[12px] font-bold uppercase tracking-wider transition-colors duration-300"
                >
                  Read more
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
