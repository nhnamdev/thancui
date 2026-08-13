'use client';

import Image from 'next/image';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1c1c1c] text-[#a6a6a6] font-sans py-[60px] relative border-t border-[#2c2c2c]">
      <div className="grid-container">
        {/* Top Area: 3-column widgets */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[40px] mb-[40px]">
          {/* Column 1: Widget Intro */}
          <div className="flex flex-col gap-4 text-justify">
            <div className="flex flex-col gap-2">
              <Image
                src="/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/footer_logo.png"
                alt="THALOCA"
                width={200}
                height={50}
                className="w-auto h-[40px] object-contain"
              />
              <p className="font-bold text-[14px] text-white tracking-wider uppercase mt-1">
                Vietnam Charcoal Manufacturer & Exporter Since 2008
              </p>
            </div>
            <p className="text-[14px] leading-[24px]">
              THALOCA is a Vietnam-based manufacturer and exporter of charcoal and biomass fuel products, serving international markets since 2008. We supply all four major charcoal categories together with OEM production, private label, packaging, and export solutions for customers worldwide. Committed to transparency, consistency, and responsible business practices, THALOCA strives to become a trusted long-term supply partner for customers around the world.
            </p>
          </div>

          {/* Column 2: Working Time */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-bold text-[16px] uppercase tracking-wider pb-2 border-b border-[#2c2c2c]">
              WORKING TIME
            </h4>
            <ul className="text-[14px] leading-[28px]">
              <li>Weekdays: 08:00 – 17:00 (GMT +7)</li>
              <li>Saturday: 08:00 – 12:00 (GMT +7)</li>
              <li>Sunday: Closed</li>
              <li className="mt-2 text-[#dd3333] font-bold">
                Urgent Support: Available 24/7 via Email, Hotline, or WhatsApp
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-bold text-[16px] uppercase tracking-wider pb-2 border-b border-[#2c2c2c]">
              CONTACT US
            </h4>
            <div className="flex flex-col gap-[15px] text-[14px] leading-[24px]">
              <div className="flex gap-[10px]">
                <i className="fa-solid fa-house mt-1 text-[#dd3333] w-4"></i>
                <div>
                  <span className="font-bold text-white block">Head Office:</span>
                  167 Xa Dan Street, Dong Da Ward, Hanoi, Vietnam
                  <span className="font-bold text-white block mt-1">Office:</span>
                  8/443 Doi Can Street, Ngoc Ha Ward, Hanoi, Vietnam
                </div>
              </div>

              <div className="flex gap-[10px]">
                <i className="fa-solid fa-phone mt-1 text-[#dd3333] w-4"></i>
                <div>
                  <span className="font-bold text-white block">Global Sales (Ms. Rossie):</span>
                  Mobile / WhatsApp: <span className="text-white font-bold">+84 823 659 659</span>
                  <span className="block">Hotline 2: +84 942 561988</span>
                </div>
              </div>

              <div className="flex gap-[10px]">
                <i className="fa-solid fa-envelope mt-1 text-[#dd3333] w-4"></i>
                <div>
                  <span className="font-bold text-white block">Email:</span>
                  <a href="mailto:charcoal@thaloca.com" className="hover:text-white transition-colors text-[#dd3333]">
                    charcoal@thaloca.com
                  </a>
                  <br />
                  <a href="mailto:charcoal4@thaloca.com" className="hover:text-white transition-colors text-[#dd3333]">
                    charcoal4@thaloca.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Area: Sub-footer copyright */}
        <div className="border-t border-[#2c2c2c] pt-[20px] flex flex-col md:flex-row items-center justify-between text-[12px] uppercase tracking-widest text-[#666]">
          <div>
            COPYRIGHT © 2009 THANGLONG CAPITAL JSC. ALL RIGHTS RESERVED
          </div>
        </div>
      </div>

      {/* Floating Back to Top Button */}
      <button
        onClick={scrollToTop}
        className="group fixed bottom-[20px] right-[20px] bg-black/60 backdrop-blur-md border border-white/20 hover:bg-[#dd3333] hover:border-[#dd3333] hover:shadow-[0_0_20px_rgba(221,51,51,0.6)] text-white w-[48px] h-[48px] rounded-full flex items-center justify-center transition-all duration-300 z-50 cursor-pointer shadow-lg hover:-translate-y-1 hover:scale-110"
        title="Back to Top"
        aria-label="Back to top"
      >
        <i className="fa-solid fa-chevron-up text-[16px] transition-transform duration-300 group-hover:-translate-y-0.5"></i>
      </button>
    </footer>
  );
}

