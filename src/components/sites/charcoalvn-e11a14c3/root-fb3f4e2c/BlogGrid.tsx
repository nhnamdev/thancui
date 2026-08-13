'use client';

import Image from 'next/image';
import Link from 'next/link';

interface BlogPost {
  title: string;
  image?: string;
  href: string;
}

const posts: BlogPost[] = [
  {
    title: 'Products & Applications',
    image: '/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/blog_bbq_briquets.png',
    href: '/products-applications/',
  },
  {
    title: 'Manufacturing & Quality',
    image: '/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/blog_coconut.jpg',
    href: '/manufacturing-quality/',
  },
  {
    title: 'Export & Compliance',
    image: '/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/blog_vincharcoal.jpg',
    href: '/export-compliance/',
  },
  {
    title: 'Market Insights',
    href: '/market-insights/',
  },
  {
    title: 'Sustainability & Biomass',
    image: '/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/blog_sawdust_saudi.png',
    href: '/sustainability-biomass/',
  },
];

interface BlogGridProps {
  onGetCatalogueClick: () => void;
}

export default function BlogGrid({ onGetCatalogueClick }: BlogGridProps) {
  return (
    <section className="bg-white py-[80px] font-sans border-b border-[#eee]">
      <div className="grid-container">
        {/* Header Title with Rule */}
        <div className="flex items-center gap-[15px] mb-[50px] uppercase font-bold text-[20px] md:text-[24px] text-[#151515]">
          <span className="tracking-widest min-w-max hover-underline-expand cursor-pointer">Blog</span>
          <div className="h-[2px] bg-gradient-to-r from-[#dd3333] via-[#ddd] to-transparent flex-grow"></div>
        </div>

        {/* 5-Column Row Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-[20px] mb-[50px]">
          {posts.map((post, idx) => (
            <article
              key={idx}
              className="group/blog flex flex-col border border-[#e8e8e8] rounded-md overflow-hidden bg-white shadow-sm hover:shadow-xl hover:border-[#dd3333]/40 hover:-translate-y-2 transition-all duration-500"
            >
              {/* Thumbnail Container */}
              <Link href={post.href} className="relative block aspect-square overflow-hidden group/img bg-gray-100">
                {post.image ? (
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 20vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover/blog:scale-110"
                  />
                ) : (
                  // Fallback icon placeholder for posts without cover images
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-gray-50 group-hover/blog:bg-gray-100 transition-colors">
                    <i className="fa-solid fa-newspaper text-gray-300 group-hover/blog:text-[#dd3333] text-[40px] mb-2 transition-colors duration-300"></i>
                    <span className="text-[12px] text-gray-400">Article</span>
                  </div>
                )}
                {/* Hover gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover/blog:opacity-100 transition-opacity duration-300 flex items-end p-3">
                  <span className="text-[11px] text-white font-bold uppercase tracking-wider flex items-center gap-1">
                    <span>Read Article</span>
                    <i className="fa-solid fa-chevron-right text-[9px] transform translate-x-0 group-hover/blog:translate-x-1 transition-transform"></i>
                  </span>
                </div>
              </Link>

              {/* Title Section */}
              <div className="p-[16px] flex-grow flex items-center justify-center text-center">
                <h3 className="text-[14px] font-bold text-[#151515] leading-[20px] group-hover/blog:text-[#dd3333] transition-colors duration-300">
                  <Link href={post.href}>{post.title}</Link>
                </h3>
              </div>
            </article>
          ))}
        </div>

        {/* Footer Get Catalogue Button */}
        <div className="flex justify-center">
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

