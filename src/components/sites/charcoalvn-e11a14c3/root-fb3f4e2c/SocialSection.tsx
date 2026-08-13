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
      className="relative bg-cover bg-bottom bg-no-repeat bg-fixed py-[80px] text-white font-sans overflow-hidden"
      style={{ backgroundImage: "url('/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/social_bg.jpg')" }}
    >
      {/* Dark overlay backdrop with gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#151515]/90 via-[#151515]/75 to-[#151515]/90 z-0"></div>

      <div className="grid-container relative z-10 text-center">
        {/* Title */}
        <h2 className="text-[28px] md:text-[46px] font-bold mb-[10px] tracking-wide">
          Follow us on Social media
        </h2>
        <p className="text-[14px] text-white/80 mb-[50px] uppercase tracking-wider">
          For more events and news updates, subscribe and follow us
        </p>

        {/* 3 Columns Glass Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[30px] max-w-[960px] mx-auto">
          {channels.map((ch, idx) => (
            <a
              key={idx}
              href={ch.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center p-6 bg-white/10 backdrop-blur-md border border-white/15 hover:border-[#dd3333] hover:bg-white/15 rounded-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_15px_30px_rgba(221,51,51,0.25)]"
            >
              {/* Icon container */}
              <div className="w-[68px] h-[68px] bg-white/15 border border-white/20 rounded-full flex items-center justify-center text-[28px] mb-[18px] group-hover:scale-115 group-hover:rotate-6 group-hover:bg-[#dd3333] group-hover:border-[#dd3333] group-hover:shadow-[0_0_20px_rgba(221,51,51,0.8)] transition-all duration-300">
                <i className={`${ch.icon} text-white`}></i>
              </div>
              {/* Title */}
              <h3 className="text-[20px] font-bold mb-[6px] group-hover:text-[#dd3333] transition-colors">{ch.name}</h3>
              {/* Slogan */}
              <div className="text-[12px] font-bold text-white/70 uppercase tracking-widest group-hover:text-white transition-colors">
                {ch.slogan}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

