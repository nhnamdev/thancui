'use client';

import Link from 'next/link';

interface AboutSectionProps {
  onGetCatalogueClick: () => void;
}

export default function AboutSection({ onGetCatalogueClick }: AboutSectionProps) {
  return (
    <section className="bg-white py-[80px] font-sans border-b border-[#eee] relative overflow-hidden">
      {/* Background subtle ambient glow */}
      <div className="absolute -top-[100px] left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-r from-red-500/5 via-amber-500/5 to-red-500/5 blur-3xl pointer-events-none rounded-full"></div>

      <div className="grid-container text-center max-w-[860px] relative z-10">
        {/* Subtitle / Title */}
        <h1 className="text-[28px] sm:text-[36px] md:text-[46px] font-bold text-[#151515] leading-tight mb-[30px] uppercase tracking-wide">
          THALOCA <span className="text-[#dd3333]">|</span> Vietnam Charcoal Manufacturer, Exporter, OEM supplier
        </h1>
        <div className="w-[80px] h-[3px] bg-[#dd3333] mx-auto mb-[40px] rounded-full transition-all duration-300 hover:w-[120px]"></div>

        {/* Paragraph 1 */}
        <p className="text-[15px] sm:text-[16px] text-[#555] leading-[26px] mb-[24px] text-justify md:text-center transition-colors hover:text-[#222]">
          THALOCA (Thang Long Capital Joint Stock Company), established in 2008, is a Vietnam-based manufacturer and exporter of charcoal and biomass fuel products operating under the registered brand VINACHARCOAL®.
        </p>

        {/* Paragraph 2 */}
        <p className="text-[15px] sm:text-[16px] text-[#555] leading-[26px] mb-[24px] text-justify md:text-center transition-colors hover:text-[#222]">
          Unlike many suppliers that specialize in only one or two product categories, THALOCA offers integrated manufacturing and supply capabilities across all four major charcoal groups: Wood Charcoal, Sawdust Briquette Charcoal, Coconut Charcoal Products, and White Charcoal (Binchotan). This enables customers to source multiple charcoal products from a single, reliable partner while maintaining consistent quality and service standards.
        </p>

        {/* Paragraph 3 */}
        <p className="text-[15px] sm:text-[16px] text-[#555] leading-[26px] mb-[24px] text-justify md:text-center transition-colors hover:text-[#222]">
          Supported by a network of manufacturing, processing, and packaging facilities across Vietnam, THALOCA supplies charcoal and biomass fuel solutions to customers in Australia, the United States, Japan, South Korea, Europe, the Middle East, and other international markets.
        </p>

        {/* Paragraph 4 */}
        <p className="text-[15px] sm:text-[16px] text-[#555] leading-[26px] mb-[40px] text-justify md:text-center transition-colors hover:text-[#222]">
          In addition to manufacturing, we provide OEM and Private Label production, packaging development, and export support tailored to customer requirements. THALOCA is committed to delivering reliable quality, stable supply, and long-term partnerships for customers worldwide.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-[15px]">
          <Link
            href="/about-us/"
            className="group flex items-center gap-[10px] bg-black hover:bg-[#dd3333] text-white px-[32px] py-[16px] font-bold text-[14px] uppercase tracking-wider rounded-sm transition-all duration-300 shadow-md hover:shadow-[0_8px_25px_rgba(0,0,0,0.25)] hover:-translate-y-[3px] btn-shimmer"
          >
            <i className="fa-solid fa-sitemap transition-transform duration-300 group-hover:rotate-12"></i>
            <span>About us</span>
          </Link>
          <button
            onClick={onGetCatalogueClick}
            className="group flex items-center gap-[10px] bg-[#dd3333] hover:bg-black text-white px-[32px] py-[16px] font-bold text-[14px] uppercase tracking-wider rounded-sm transition-all duration-300 shadow-md hover:shadow-[0_8px_25px_rgba(221,51,51,0.4)] hover:-translate-y-[3px] cursor-pointer btn-shimmer"
          >
            <i className="fa-solid fa-download transition-transform duration-300 group-hover:translate-y-[2px]"></i>
            <span>Get Catalogue</span>
          </button>
        </div>
      </div>
    </section>
  );
}

