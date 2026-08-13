'use client';

import Link from 'next/link';

interface AboutSectionProps {
  onGetCatalogueClick: () => void;
}

export default function AboutSection({ onGetCatalogueClick }: AboutSectionProps) {
  return (
    <section className="bg-white py-[80px] font-sans border-b border-[#eee]">
      <div className="grid-container text-center max-w-[860px]">
        {/* Subtitle / Title */}
        <h1 className="text-[28px] sm:text-[36px] md:text-[46px] font-bold text-[#151515] leading-tight mb-[40px] uppercase tracking-wide">
          THALOCA | Vietnam Charcoal Manufacturer, Exporter, OEM supplier
        </h1>

        {/* Paragraph 1 */}
        <p className="text-[15px] sm:text-[16px] text-[#555] leading-[26px] mb-[24px] text-justify md:text-center">
          THALOCA (Thang Long Capital Joint Stock Company), established in 2008, is a Vietnam-based manufacturer and exporter of charcoal and biomass fuel products operating under the registered brand VINACHARCOAL®.
        </p>

        {/* Paragraph 2 */}
        <p className="text-[15px] sm:text-[16px] text-[#555] leading-[26px] mb-[24px] text-justify md:text-center">
          Unlike many suppliers that specialize in only one or two product categories, THALOCA offers integrated manufacturing and supply capabilities across all four major charcoal groups: Wood Charcoal, Sawdust Briquette Charcoal, Coconut Charcoal Products, and White Charcoal (Binchotan). This enables customers to source multiple charcoal products from a single, reliable partner while maintaining consistent quality and service standards.
        </p>

        {/* Paragraph 3 */}
        <p className="text-[15px] sm:text-[16px] text-[#555] leading-[26px] mb-[24px] text-justify md:text-center">
          Supported by a network of manufacturing, processing, and packaging facilities across Vietnam, THALOCA supplies charcoal and biomass fuel solutions to customers in Australia, the United States, Japan, South Korea, Europe, the Middle East, and other international markets.
        </p>

        {/* Paragraph 4 */}
        <p className="text-[15px] sm:text-[16px] text-[#555] leading-[26px] mb-[40px] text-justify md:text-center">
          In addition to manufacturing, we provide OEM and Private Label production, packaging development, and export support tailored to customer requirements. THALOCA is committed to delivering reliable quality, stable supply, and long-term partnerships for customers worldwide.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-[15px]">
          <Link
            href="/about-us/"
            className="flex items-center gap-[8px] bg-black hover:bg-[#dd3333] text-white px-[30px] py-[15px] font-bold text-[14px] uppercase tracking-wider rounded-sm transition-all duration-300 shadow-md hover:-translate-y-[2px]"
          >
            <i className="fa-solid fa-sitemap"></i>
            <span>About us</span>
          </Link>
          <button
            onClick={onGetCatalogueClick}
            className="flex items-center gap-[8px] bg-[#dd3333] hover:bg-black text-white px-[30px] py-[15px] font-bold text-[14px] uppercase tracking-wider rounded-sm transition-all duration-300 shadow-md hover:-translate-y-[2px] cursor-pointer"
          >
            <i className="fa-solid fa-download"></i>
            <span>Get Catalogue</span>
          </button>
        </div>
      </div>
    </section>
  );
}
