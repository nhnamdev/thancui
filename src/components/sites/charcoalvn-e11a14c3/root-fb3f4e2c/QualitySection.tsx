'use client';

export default function QualitySection() {
  return (
    <section className="bg-[#151515] text-white py-[80px] font-sans relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-[#dd3333]/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2"></div>

      <div className="grid-container grid grid-cols-1 lg:grid-cols-2 gap-[40px] items-center relative z-10">
        {/* Left Column: Video Container */}
        <div className="relative w-full aspect-[16/9] lg:aspect-auto lg:h-[420px] bg-black overflow-hidden rounded-lg group border border-white/15 hover:border-[#dd3333] shadow-2xl transition-all duration-500 hover:shadow-[0_0_30px_rgba(221,51,51,0.3)]">
          {/* Fallback Background Image (underneath video) */}
          <div
            className="absolute inset-0 bg-cover bg-center opacity-40 transition-transform duration-700 group-hover:scale-105"
            style={{ backgroundImage: "url('/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/quality_bg_fallback.jpg')" }}
          ></div>

          <video
            className="absolute inset-0 w-full h-full object-cover z-10 transition-transform duration-700 group-hover:scale-105"
            autoPlay
            muted
            loop
            playsInline
            src="/sites/charcoalvn-e11a14c3/root-fb3f4e2c/videos/aboutus.mp4"
          />
          {/* Video overlay vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-20 pointer-events-none"></div>
        </div>

        {/* Right Column: Text & Bullets */}
        <div className="flex flex-col">
          <h2 className="text-[28px] md:text-[36px] font-bold tracking-wider mb-[30px] border-b-2 border-white/10 pb-4 flex items-center gap-3">
            <span>QUALITY & CAPABILITY</span>
            <span className="w-3 h-3 rounded-full bg-[#dd3333] animate-pulse"></span>
          </h2>

          <div className="flex flex-col gap-[20px]">
            {/* Bullet Item 1 */}
            <div className="group flex gap-[20px] p-4 rounded-lg transition-all duration-300 hover:bg-white/5 hover:border hover:border-white/10">
              <div className="flex-shrink-0 w-[54px] h-[54px] bg-white/10 border border-white/20 rounded-full flex items-center justify-center text-[20px] group-hover:bg-[#dd3333] group-hover:border-[#dd3333] group-hover:text-white group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-md">
                <i className="fa-solid fa-truck text-[#dd3333] group-hover:text-white transition-colors duration-300"></i>
              </div>
              <div className="flex flex-col">
                <h3 className="text-[18px] font-bold mb-[8px] uppercase tracking-wide group-hover:text-[#dd3333] transition-colors">Quality</h3>
                <ul className="list-disc list-inside text-white/70 text-[14px] sm:text-[15px] space-y-[4px]">
                  <li>Raw materials sourced and controlled from forest to kiln</li>
                  <li>Production according to agreed specifications and grades</li>
                  <li>Quality control checks from manufacturing to container loading</li>
                  <li>Packaging solutions optimized for durability and branding</li>
                </ul>
              </div>
            </div>

            {/* Bullet Item 2 */}
            <div className="group flex gap-[20px] p-4 rounded-lg transition-all duration-300 hover:bg-white/5 hover:border hover:border-white/10">
              <div className="flex-shrink-0 w-[54px] h-[54px] bg-white/10 border border-white/20 rounded-full flex items-center justify-center text-[20px] group-hover:bg-[#dd3333] group-hover:border-[#dd3333] group-hover:text-white group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-md">
                <i className="fa-solid fa-box-archive text-[#dd3333] group-hover:text-white transition-colors duration-300"></i>
              </div>
              <div className="flex flex-col">
                <h3 className="text-[18px] font-bold mb-[8px] uppercase tracking-wide group-hover:text-[#dd3333] transition-colors">Supply Capability</h3>
                <ul className="list-disc list-inside text-white/70 text-[14px] sm:text-[15px] space-y-[4px]">
                  <li>Diverse charcoal portfolio for multiple industrial & BBQ uses</li>
                  <li>Stable raw material sourcing network across key forestry regions</li>
                  <li>OEM, private label, and customizable box packaging designs</li>
                  <li>Proven supply history shipping to global B2B clients</li>
                </ul>
              </div>
            </div>

            {/* Bullet Item 3 */}
            <div className="group flex gap-[20px] p-4 rounded-lg transition-all duration-300 hover:bg-white/5 hover:border hover:border-white/10">
              <div className="flex-shrink-0 w-[54px] h-[54px] bg-white/10 border border-white/20 rounded-full flex items-center justify-center text-[20px] group-hover:bg-[#dd3333] group-hover:border-[#dd3333] group-hover:text-white group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-md">
                <i className="fa-solid fa-users text-[#dd3333] group-hover:text-white transition-colors duration-300"></i>
              </div>
              <div className="flex flex-col">
                <h3 className="text-[18px] font-bold mb-[8px] uppercase tracking-wide group-hover:text-[#dd3333] transition-colors">Long-Term Partnership</h3>
                <ul className="list-disc list-inside text-white/70 text-[14px] sm:text-[15px] space-y-[4px]">
                  <li>Supporting importers and distributors in market penetration</li>
                  <li>Full transparency in certification, logistics, and compliance</li>
                  <li>Fast communication response times and after-sales support</li>
                  <li>Mutual growth goals with consistent pricing stability</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

