'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

const slides = [
  '/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/slide-01.jpg',
  '/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/slide-02.png',
  '/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/slide-03.png',
  '/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/slide-04.jpg',
  '/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/slide-05.jpg',
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative w-full h-[250px] sm:h-[380px] md:h-[548px] bg-black overflow-hidden group">
      {/* Slides */}
      {slides.map((src, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          <Image
            src={src}
            alt={`Slide ${index + 1}`}
            fill
            priority={index === 0}
            sizes="100vw"
            className={`object-cover object-center transition-transform duration-700 ease-out ${
              index === current ? 'animate-ken-burns' : 'scale-100'
            }`}
          />
          {/* Subtle gradient vignette at top and bottom */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40 pointer-events-none"></div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        aria-label="Previous Slide"
        className="absolute left-[20px] top-1/2 -translate-y-1/2 bg-black/40 backdrop-blur-md border border-white/20 hover:bg-[#dd3333] hover:border-[#dd3333] hover:shadow-[0_0_20px_rgba(221,51,51,0.6)] text-white w-[42px] md:w-[52px] h-[42px] md:h-[52px] rounded-full flex items-center justify-center transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110 cursor-pointer z-20"
      >
        <i className="fa-solid fa-chevron-left text-[18px] md:text-[20px] -translate-x-[1px]"></i>
      </button>
      <button
        onClick={nextSlide}
        aria-label="Next Slide"
        className="absolute right-[20px] top-1/2 -translate-y-1/2 bg-black/40 backdrop-blur-md border border-white/20 hover:bg-[#dd3333] hover:border-[#dd3333] hover:shadow-[0_0_20px_rgba(221,51,51,0.6)] text-white w-[42px] md:w-[52px] h-[42px] md:h-[52px] rounded-full flex items-center justify-center transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110 cursor-pointer z-20"
      >
        <i className="fa-solid fa-chevron-right text-[18px] md:text-[20px] translate-x-[1px]"></i>
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-[24px] left-1/2 -translate-x-1/2 flex items-center gap-[8px] z-20 bg-black/30 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-[8px] rounded-full transition-all duration-500 cursor-pointer ${
              idx === current
                ? 'w-[28px] bg-[#dd3333] shadow-[0_0_10px_rgba(221,51,51,0.8)]'
                : 'w-[8px] bg-white/50 hover:bg-white hover:scale-125'
            }`}
          ></button>
        ))}
      </div>
    </div>
  );
}

