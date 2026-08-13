'use client';

export default function QualitySection() {
  return (
    <section className="bg-[#151515] text-white py-[80px] font-sans">
      <div className="grid-container grid grid-cols-1 lg:grid-cols-2 gap-[40px] items-center">
        {/* Left Column: Video */}
        <div className="relative w-full aspect-[16/9] lg:aspect-auto lg:h-[400px] bg-black overflow-hidden rounded-sm group">
          {/* Fallback Background Image (underneath video) */}
          <div
            className="absolute inset-0 bg-cover bg-center opacity-40"
            style={{ backgroundImage: "url('/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/quality_bg_fallback.jpg')" }}
          ></div>

          <video
            className="absolute inset-0 w-full h-full object-cover z-10"
            autoPlay
            muted
            loop
            playsInline
            src="/sites/charcoalvn-e11a14c3/root-fb3f4e2c/videos/aboutus.mp4"
          />
        </div>

        {/* Right Column: Text & Bullets */}
        <div className="flex flex-col">
          <h2 className="text-[28px] md:text-[36px] font-bold tracking-wider mb-[30px] border-b-2 border-white/10 pb-4">
            QUALITY & CAPABILITY
          </h2>

          <div className="flex flex-col gap-[30px]">
            {/* Bullet Item 1 */}
            <div className="flex gap-[20px]">
              <div className="flex-shrink-0 w-[50px] h-[50px] bg-white/10 border border-white/20 rounded-full flex items-center justify-center text-[18px]">
                <i className="fa-solid fa-truck text-[#dd3333]"></i>
              </div>
              <div className="flex flex-col">
                <h3 className="text-[18px] font-bold mb-[8px] uppercase tracking-wide">Quality</h3>
                <ul className="list-disc list-inside text-white/70 text-[14px] sm:text-[15px] space-y-[4px]">
                  <li>Raw materials sourced and controlled from forest to kiln</li>
                  <li>Production according to agreed specifications and grades</li>
                  <li>Quality control checks from manufacturing to container loading</li>
                  <li>Packaging solutions optimized for durability and branding</li>
                </ul>
              </div>
            </div>

            {/* Bullet Item 2 */}
            <div className="flex gap-[20px]">
              <div className="flex-shrink-0 w-[50px] h-[50px] bg-white/10 border border-white/20 rounded-full flex items-center justify-center text-[18px]">
                <i className="fa-solid fa-box-archive text-[#dd3333]"></i>
              </div>
              <div className="flex flex-col">
                <h3 className="text-[18px] font-bold mb-[8px] uppercase tracking-wide">Supply Capability</h3>
                <ul className="list-disc list-inside text-white/70 text-[14px] sm:text-[15px] space-y-[4px]">
                  <li>Diverse charcoal portfolio for multiple industrial & BBQ uses</li>
                  <li>Stable raw material sourcing network across key forestry regions</li>
                  <li>OEM, private label, and customizable box packaging designs</li>
                  <li>Proven supply history shipping to global B2B clients</li>
                </ul>
              </div>
            </div>

            {/* Bullet Item 3 */}
            <div className="flex gap-[20px]">
              <div className="flex-shrink-0 w-[50px] h-[50px] bg-white/10 border border-white/20 rounded-full flex items-center justify-center text-[18px]">
                <i className="fa-solid fa-users text-[#dd3333]"></i>
              </div>
              <div className="flex flex-col">
                <h3 className="text-[18px] font-bold mb-[8px] uppercase tracking-wide">Long-Term Partnership</h3>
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
