'use client';

interface SocialChannel {
  name: string;
  slogan: string;
  icon: string;
  href: string;
}

const channels: SocialChannel[] = [
  {
    name: 'YouTube',
    slogan: 'View Exclusive Videos',
    icon: 'fa-brands fa-youtube',
    href: 'https://www.youtube.com/channel/UCged_7wY6MKtEjvbmv_cyGA',
  },
  {
    name: 'Facebook',
    slogan: 'Join the Conversation',
    icon: 'fa-brands fa-facebook',
    href: 'https://www.facebook.com/VinaCharcoal/',
  },
  {
    name: 'Tiktok',
    slogan: 'Follow us on Tiktok',
    icon: 'fa-brands fa-tiktok',
    href: 'https://www.tiktok.com/@vinacharcoal?lang=en',
  },
];

export default function SocialSection() {
  return (
    <section
      className="relative bg-cover bg-bottom bg-no-repeat bg-fixed py-[60px] text-white font-sans overflow-hidden"
      style={{ backgroundImage: "url('/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/social_bg.jpg')" }}
    >
      {/* Dark overlay backdrop */}
      <div className="absolute inset-0 bg-[#151515]/60 z-0"></div>

      <div className="grid-container relative z-10 text-center">
        {/* Title */}
        <h2 className="text-[28px] md:text-[46px] font-bold mb-[10px] tracking-wide">
          Follow us on Social media
        </h2>
        <p className="text-[14px] text-white/80 mb-[40px] uppercase tracking-wider">
          For more events and news updates, subscribe and follow us
        </p>

        {/* 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[30px] max-w-[900px] mx-auto">
          {channels.map((ch, idx) => (
            <a
              key={idx}
              href={ch.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center group py-4 hover:bg-white/5 rounded-sm transition-colors duration-300"
            >
              {/* Icon container */}
              <div className="w-[60px] h-[60px] bg-white/10 rounded-full flex items-center justify-center text-[24px] mb-[15px] group-hover:scale-110 transition-transform duration-300">
                <i className={`${ch.icon}`}></i>
              </div>
              {/* Title */}
              <h3 className="text-[18px] font-bold mb-[4px]">{ch.name}</h3>
              {/* Slogan */}
              <div className="text-[12px] font-bold text-white/60 uppercase tracking-widest">
                {ch.slogan}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
