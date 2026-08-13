'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function TopHeader() {
  return (
    <div className="hidden md:block bg-[#0c0c0c] border-b border-[#1c1c1c] text-[#a6a6a6] text-[13px] py-[8px] font-sans">
      <div className="grid-container flex justify-between items-center">
        {/* Left: Languages */}
        <ul className="flex items-center gap-[15px]">
          <li>
            <Link href="/lib/lang.php?lang=kor" className="flex items-center gap-[6px] hover:text-white transition-colors duration-200">
              <Image
                src="/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/flag_korea.png"
                alt="한국어"
                width={16}
                height={16}
                className="w-[16px] h-[16px] object-contain"
              />
              <span>한국어</span>
            </Link>
          </li>
          <li>
            <Link href="/lib/lang.php?lang=jp" className="flex items-center gap-[6px] hover:text-white transition-colors duration-200">
              <Image
                src="/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/flag_japan.png"
                alt="日本語"
                width={16}
                height={16}
                className="w-[16px] h-[16px] object-contain"
              />
              <span>日本語</span>
            </Link>
          </li>
          <li>
            <Link href="/lib/lang.php?lang=arabic" className="flex items-center gap-[6px] hover:text-white transition-colors duration-200">
              <Image
                src="/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/flag_arabic.png"
                alt="ربية"
                width={16}
                height={16}
                className="w-[16px] h-[16px] object-contain"
              />
              <span>ربية</span>
            </Link>
          </li>
          <li>
            <Link href="/lib/lang.php?lang=en" className="flex items-center gap-[6px] hover:text-white transition-colors duration-200">
              <Image
                src="/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/flag_english.png"
                alt="English"
                width={16}
                height={16}
                className="w-[16px] h-[16px] object-contain"
              />
              <span>English</span>
            </Link>
          </li>
        </ul>

        {/* Right: Contact */}
        <ul className="flex items-center gap-[20px]">
          <li>
            <a href="mailto:charcoal@thaloca.com" className="flex items-center gap-[6px] hover:text-white transition-colors duration-200">
              <i className="fa-regular fa-envelope"></i>
              <span>charcoal@thaloca.com</span>
            </a>
          </li>
          <li className="flex items-center gap-[6px]">
            <i className="fa-solid fa-phone"></i>
            <span>+84 823 659 659</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
