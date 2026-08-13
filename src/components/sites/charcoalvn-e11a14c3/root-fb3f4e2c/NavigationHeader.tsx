'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface SubMenuItem {
  title: string;
  href: string;
}

interface MenuWithChildren {
  title: string;
  href: string;
  items: SubMenuItem[];
}

export default function NavigationHeader() {
  const [isSticky, setIsSticky] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY >= 100) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const productsMenu: MenuWithChildren = {
    title: 'Products',
    href: '/products/',
    items: [
      { title: 'Wood Charcoal', href: '/wood-charcoal/' },
      { title: 'Sawdust Charcoal', href: '/sawdust-charcoal-1638/' },
      { title: 'Coconut Charcoal Briquettes', href: '/coconut-charcoal-briquettes/' },
      { title: 'Binchotan - White Charcoal', href: '/binchotan-white-charcoal/' },
      { title: 'Household Biomass Fuel', href: '/household-biomass-fuel/' },
      { title: 'Bbq Grills & Accessories', href: '/bbq-grills-accessories/' },
    ],
  };

  const networkMenu: MenuWithChildren = {
    title: 'Manufacturing Network',
    href: '/manufacturing-network/',
    items: [
      { title: 'Wood Charcoal Production & Storage Facility 1', href: '/wood-charcoal-production-storage-facility-1/' },
      { title: 'Wood Charcoal Production & Storage Facility 2', href: '/wood-charcoal-production-storage-facility-2/' },
      { title: 'Wood Charcoal Production & Storage Facility 3', href: '/wood-charcoal-production-storage-facility-3/' },
      { title: 'White charcoal packaging warehouse', href: '/white-charcoal-packaging-warehouse/' },
      { title: 'Sawdust charcoal Factory 1', href: '/sawdust-charcoal-factory-1/' },
      { title: 'Sawdust charcoal Factory 2', href: '/sawdust-charcoal-factory-2/' },
      { title: 'Coconut charcoal Factory', href: '/coconut-charcoal-factory/' },
    ],
  };

  const blogMenu: MenuWithChildren = {
    title: 'Blog',
    href: '/blog/',
    items: [
      { title: 'Products & Applications', href: '/products-applications/' },
      { title: 'Manufacturing & Quality', href: '/manufacturing-quality/' },
      { title: 'Export & Compliance', href: '/export-compliance/' },
      { title: 'Market Insights', href: '/market-insights/' },
      { title: 'Sustainability & Biomass', href: '/sustainability-biomass/' },
    ],
  };

  return (
    <div className="w-full relative">
      <header
        className={`w-full bg-white z-50 border-b border-[#eee] transition-all duration-300 ${
          isSticky ? 'fixed top-0 left-0 shadow-md py-[10px]' : 'relative py-[15px]'
        }`}
      >
        <div className="grid-container flex items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="block">
              <Image
                src="/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/nav_logo.jpg"
                alt="THALOCA | Vietnam Charcoal Manufacturer, Exporter, EOM supplier"
                width={180}
                height={52}
                priority
                className={`transition-all duration-300 ${isSticky ? 'h-[40px] w-auto' : 'h-[52px] w-auto'}`}
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-[28px] font-sans font-semibold text-[15px] text-[#222]">
            <Link href="/" className="hover:text-[#dd3333] transition-colors py-2 hover-underline-expand">
              Home
            </Link>

            {/* Products Dropdown */}
            <div className="relative group py-2">
              <Link href={productsMenu.href} className="hover:text-[#dd3333] flex items-center gap-1.5 transition-colors hover-underline-expand">
                <span>{productsMenu.title}</span>
                <i className="fa-solid fa-chevron-down text-[10px] transition-transform duration-300 group-hover:rotate-180"></i>
              </Link>
              <div className="absolute top-full left-0 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 pointer-events-none group-hover:pointer-events-auto transition-all duration-300 bg-white shadow-2xl border-t-2 border-t-[#dd3333] border border-[#eee] py-3 w-[250px] z-50 rounded-b-md">
                {productsMenu.items.map((item, idx) => (
                  <Link
                    key={idx}
                    href={item.href}
                    className="block px-5 py-2.5 hover:bg-red-50/50 hover:text-[#dd3333] transition-all duration-200 text-[14px] hover:translate-x-1.5"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>

            {/* Network Dropdown */}
            <div className="relative group py-2">
              <Link href={networkMenu.href} className="hover:text-[#dd3333] flex items-center gap-1.5 transition-colors hover-underline-expand">
                <span>Network</span>
                <i className="fa-solid fa-chevron-down text-[10px] transition-transform duration-300 group-hover:rotate-180"></i>
              </Link>
              <div className="absolute top-full left-0 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 pointer-events-none group-hover:pointer-events-auto transition-all duration-300 bg-white shadow-2xl border-t-2 border-t-[#dd3333] border border-[#eee] py-3 w-[350px] z-50 rounded-b-md">
                {networkMenu.items.map((item, idx) => (
                  <Link
                    key={idx}
                    href={item.href}
                    className="block px-5 py-2.5 hover:bg-red-50/50 hover:text-[#dd3333] transition-all duration-200 text-[14px] hover:translate-x-1.5"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>

            <Link href="/about-us/" className="hover:text-[#dd3333] transition-colors py-2 hover-underline-expand">
              About us
            </Link>

            {/* Blog Dropdown */}
            <div className="relative group py-2">
              <Link href={blogMenu.href} className="hover:text-[#dd3333] flex items-center gap-1.5 transition-colors hover-underline-expand">
                <span>{blogMenu.title}</span>
                <i className="fa-solid fa-chevron-down text-[10px] transition-transform duration-300 group-hover:rotate-180"></i>
              </Link>
              <div className="absolute top-full left-0 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 pointer-events-none group-hover:pointer-events-auto transition-all duration-300 bg-white shadow-2xl border-t-2 border-t-[#dd3333] border border-[#eee] py-3 w-[230px] z-50 rounded-b-md">
                {blogMenu.items.map((item, idx) => (
                  <Link
                    key={idx}
                    href={item.href}
                    className="block px-5 py-2.5 hover:bg-red-50/50 hover:text-[#dd3333] transition-all duration-200 text-[14px] hover:translate-x-1.5"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>


            <Link href="/faq/" className="hover:text-[#dd3333] transition-colors py-2">
              FAQ
            </Link>

            {/* Search Icon Toggle */}
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="hover:text-[#dd3333] transition-colors p-2 cursor-pointer"
            >
              <i className="fa-solid fa-magnifying-glass"></i>
            </button>
          </nav>

          {/* Mobile Right Controls: Flags, Cart, Hamburger */}
          <div className="flex lg:hidden items-center gap-[15px]">
            {/* Mobile Flags */}
            <div className="flex items-center gap-[6px]">
              <Link href="/lib/lang.php?lang=en">
                <Image
                  src="/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/flag_usa_mobile.png"
                  alt="English"
                  width={20}
                  height={20}
                  className="w-[20px] h-[20px] object-contain rounded-full"
                />
              </Link>
              <Link href="/lib/lang.php?lang=arabic">
                <Image
                  src="/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/flag_arabic_mobile.png"
                  alt="Arabic"
                  width={20}
                  height={20}
                  className="w-[20px] h-[20px] object-contain rounded-full"
                />
              </Link>
              <Link href="/lib/lang.php?lang=jp">
                <Image
                  src="/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/flag_japan_mobile.png"
                  alt="Japanese"
                  width={20}
                  height={20}
                  className="w-[20px] h-[20px] object-contain rounded-full"
                />
              </Link>
              <Link href="/lib/lang.php?lang=kor">
                <Image
                  src="/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/flag_spanish_mobile.png"
                  alt="Korean"
                  width={20}
                  height={20}
                  className="w-[20px] h-[20px] object-contain rounded-full"
                />
              </Link>
            </div>

            {/* Shopping Cart Icon (Empty) */}
            <Link href="/thanh-toan/" className="relative text-[18px] hover:text-[#dd3333] transition-colors">
              <i className="fa-solid fa-shopping-cart"></i>
              <span className="absolute -top-2 -right-2 bg-[#dd3333] text-white rounded-full text-[10px] w-4 h-4 flex items-center justify-center font-bold">
                0
              </span>
            </Link>

            {/* Hamburger Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-[20px] p-2 hover:text-[#dd3333] cursor-pointer"
            >
              <i className={`fa-solid ${isMobileMenuOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
            </button>
          </div>
        </div>

        {/* Sliding search bar */}
        {isSearchOpen && (
          <div className="w-full bg-[#f9f9f9] border-t border-[#eee] py-3 animate-fade-in-down">
            <div className="grid-container flex items-center gap-3">
              <input
                type="text"
                placeholder="Search key..."
                className="flex-grow bg-white border border-[#ccc] px-4 py-2 text-[14px] outline-none rounded-sm"
              />
              <button className="bg-[#dd3333] text-white px-4 py-2 hover:bg-black transition-colors rounded-sm cursor-pointer font-medium text-[14px]">
                Search
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-[60px] bg-white z-40 overflow-y-auto block lg:hidden border-t border-[#eee]">
          <div className="p-4 flex flex-col gap-4 font-sans font-medium text-[16px]">
            <Link
              href="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="border-b border-[#eee] pb-2 hover:text-[#dd3333] transition-colors"
            >
              Home
            </Link>

            {/* Products (Mobile) */}
            <div className="border-b border-[#eee] pb-2">
              <div className="flex justify-between items-center hover:text-[#dd3333] cursor-pointer">
                <Link href={productsMenu.href} onClick={() => setIsMobileMenuOpen(false)}>
                  {productsMenu.title}
                </Link>
                <i className="fa-solid fa-chevron-down text-[12px]"></i>
              </div>
              <div className="pl-4 mt-2 flex flex-col gap-2 text-[14px] text-[#555]">
                {productsMenu.items.map((item, idx) => (
                  <Link
                    key={idx}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="hover:text-[#dd3333] transition-colors"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>

            {/* Network (Mobile) */}
            <div className="border-b border-[#eee] pb-2">
              <div className="flex justify-between items-center hover:text-[#dd3333] cursor-pointer">
                <Link href={networkMenu.href} onClick={() => setIsMobileMenuOpen(false)}>
                  Manufacturing Network
                </Link>
                <i className="fa-solid fa-chevron-down text-[12px]"></i>
              </div>
              <div className="pl-4 mt-2 flex flex-col gap-2 text-[14px] text-[#555]">
                {networkMenu.items.map((item, idx) => (
                  <Link
                    key={idx}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="hover:text-[#dd3333] transition-colors"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/about-us/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="border-b border-[#eee] pb-2 hover:text-[#dd3333] transition-colors"
            >
              About us
            </Link>

            {/* Blog (Mobile) */}
            <div className="border-b border-[#eee] pb-2">
              <div className="flex justify-between items-center hover:text-[#dd3333] cursor-pointer">
                <Link href={blogMenu.href} onClick={() => setIsMobileMenuOpen(false)}>
                  {blogMenu.title}
                </Link>
                <i className="fa-solid fa-chevron-down text-[12px]"></i>
              </div>
              <div className="pl-4 mt-2 flex flex-col gap-2 text-[14px] text-[#555]">
                {blogMenu.items.map((item, idx) => (
                  <Link
                    key={idx}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="hover:text-[#dd3333] transition-colors"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/faq/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="border-b border-[#eee] pb-2 hover:text-[#dd3333] transition-colors"
            >
              FAQ
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
