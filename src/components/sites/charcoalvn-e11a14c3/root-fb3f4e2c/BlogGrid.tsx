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
          <span className="tracking-widest min-w-max">Blog</span>
          <div className="h-[2px] bg-[#ddd] flex-grow"></div>
        </div>

        {/* 5-Column Row Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-[20px] mb-[50px]">
          {posts.map((post, idx) => (
            <article
              key={idx}
              className="flex flex-col border border-[#f0f0f0] rounded-sm overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              {/* Thumbnail Container */}
              <Link href={post.href} className="relative block aspect-square overflow-hidden group bg-gray-100">
                {post.image ? (
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 20vw"
                    className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                  />
                ) : (
                  // Fallback icon placeholder for posts without cover images
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                    <i className="fa-solid fa-newspaper text-gray-300 text-[40px] mb-2"></i>
                    <span className="text-[12px] text-gray-400">No Image</span>
                  </div>
                )}
                {/* Hover semi-transparent overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
              </Link>

              {/* Title Section */}
              <div className="p-[15px] flex-grow flex items-center justify-center text-center">
                <h3 className="text-[14px] font-bold text-[#151515] leading-[20px] hover:text-[#dd3333] transition-colors">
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
