'use client';

import { useState, useEffect } from 'react';

interface ContactButton {
  title: string;
  value?: string;
  icon: string;
  href: string;
  gradientClass: string;
  iconClass: string;
}

const buttons: ContactButton[] = [
  {
    title: 'WhatsApp us now',
    value: '+84 823 659 659',
    icon: 'fa-brands fa-whatsapp',
    href: 'https://wa.me/84823659659',
    gradientClass: 'from-[#3ad66e] to-[#10963b]',
    iconClass: 'from-[#42e677] to-[#0d8231]',
  },
  {
    title: 'Send an email',
    icon: 'fa-regular fa-envelope',
    href: 'mailto:charcoal@thaloca.com',
    gradientClass: 'from-[#ff3b30] to-[#b8140c]',
    iconClass: 'from-[#ff5247] to-[#9e0b04]',
  },
  {
    title: 'Call us now',
    value: '+84 823 659 659',
    icon: 'fa-solid fa-phone-volume',
    href: 'tel:+84823659659',
    gradientClass: 'from-[#a62424] to-[#610d0d]',
    iconClass: 'from-[#bd2c2c] to-[#4d0707]',
  },
];

export default function FloatingContact() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % buttons.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed bottom-[20px] left-[20px] flex flex-col gap-[10px] z-[999999] font-sans">
      {buttons.map((btn, idx) => {
        const isShaking = idx === activeIndex;
        return (
          <a
            key={idx}
            href={btn.href}
            target={btn.href.startsWith('http') ? '_blank' : undefined}
            rel={btn.href.startsWith('http') ? 'noopener noreferrer' : undefined}
            className={`flex items-center text-white relative shadow-xl hover:shadow-2xl rounded-full overflow-hidden transition-all duration-300 w-[60px] h-[60px] md:w-[175px] md:h-[52px] bg-gradient-to-b ${
              btn.gradientClass
            } hover:scale-108 hover:-translate-y-1 hover:brightness-110 ${isShaking ? 'zipo-shake-animation' : ''}`}
            title={btn.title}
          >
            {/* Top Glossy Highlight bar */}
            <div className="absolute top-[1px] left-[8px] right-[8px] h-[40%] bg-gradient-to-b from-white/50 to-transparent rounded-[15px] pointer-events-none"></div>

            {/* Circular icon wrap */}
            <div
              className={`w-[60px] h-[60px] md:w-[52px] md:h-[52px] rounded-full flex items-center justify-center absolute left-0 top-0 bg-gradient-to-b ${
                btn.iconClass
              } shadow-md transition-transform duration-300 hover:scale-110`}
            >
              <i className={`${btn.icon} text-[22px] md:text-[20px] text-white drop-shadow-md`}></i>
            </div>

            {/* Text description (hides on mobile, matches desktop width details) */}
            <div className="hidden md:flex flex-col justify-center pl-[60px] pr-[10px] w-full h-full text-left leading-tight">
              <span className="text-[10px] font-bold text-white drop-shadow-sm uppercase tracking-wide">
                {btn.title}
              </span>
              {btn.value && (
                <span className="text-[12px] font-bold text-white drop-shadow-sm mt-[2px]">
                  {btn.value}
                </span>
              )}
            </div>
          </a>

        );
      })}
    </div>
  );
}
