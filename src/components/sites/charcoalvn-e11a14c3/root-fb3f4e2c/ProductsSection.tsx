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
    <section className="bg-[#fcfcfc] py-[80px] font-sans border-b border-[#eee]">
      <div className="grid-container">
        {/* Header Title with Rule */}
        <div className="flex items-center gap-[15px] mb-[50px] uppercase font-bold text-[20px] md:text-[24px] text-[#151515]">
          <span className="tracking-widest min-w-max hover-underline-expand cursor-pointer">Our Products</span>
          <div className="h-[2px] bg-gradient-to-r from-[#dd3333] via-[#ddd] to-transparent flex-grow"></div>
        </div>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[30px]">
          {products.map((p, idx) => (
            <div
              key={idx}
              className="group/card flex flex-col border border-[#e8e8e8] rounded-md overflow-hidden bg-white shadow-sm hover:shadow-2xl hover:border-[#dd3333]/40 hover:-translate-y-2 transition-all duration-500"
            >
              {/* Image Container with Zoom & Overlay */}
              <Link href={p.href} className="relative block aspect-[3/2] overflow-hidden group">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                {/* Gradient dark overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end p-4">
                  <span className="text-white text-[12px] font-semibold tracking-wider uppercase flex items-center gap-1">
                    <span>Explore details</span>
                    <i className="fa-solid fa-arrow-right text-[10px] transform translate-x-0 group-hover:translate-x-1.5 transition-transform duration-300"></i>
                  </span>
                </div>
              </Link>

              {/* Content Panel */}
              <div className="p-[24px] flex flex-col items-center text-center justify-between flex-grow">
                <h2 className="text-[18px] md:text-[20px] font-bold text-[#151515] mb-[18px] group-hover/card:text-[#dd3333] transition-colors duration-300">
                  <Link href={p.href} className="hover-underline-expand">
                    {p.title}
                  </Link>
                </h2>
                <Link
                  href={p.href}
                  className="group/btn inline-flex items-center justify-center gap-2 border-2 border-black hover:bg-[#dd3333] hover:border-[#dd3333] hover:text-white text-black px-[24px] py-[10px] text-[12px] font-bold uppercase tracking-wider rounded-sm transition-all duration-300 btn-shimmer"
                >
                  <span>Read more</span>
                  <i className="fa-solid fa-arrow-right text-[11px] transform group-hover/btn:translate-x-1 transition-transform duration-300"></i>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

