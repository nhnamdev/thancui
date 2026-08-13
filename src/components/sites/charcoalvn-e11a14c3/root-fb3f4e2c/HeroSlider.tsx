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
            index === current ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <Image
            src={src}
            alt={`Slide ${index + 1}`}
            fill
            priority={index === 0}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-[20px] top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/60 text-white w-[40px] md:w-[50px] h-[40px] md:h-[50px] rounded-full flex items-center justify-center transition-all duration-300 opacity-0 group-hover:opacity-100 cursor-pointer"
      >
        <i className="fa-solid fa-chevron-left text-[18px] md:text-[22px]"></i>
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-[20px] top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/60 text-white w-[40px] md:w-[50px] h-[40px] md:h-[50px] rounded-full flex items-center justify-center transition-all duration-300 opacity-0 group-hover:opacity-100 cursor-pointer"
      >
        <i className="fa-solid fa-chevron-right text-[18px] md:text-[22px]"></i>
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-[20px] left-1/2 -translate-x-1/2 flex gap-[8px] z-10">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`w-[10px] h-[10px] rounded-full transition-all duration-300 ${
              idx === current ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/80'
            }`}
          ></button>
        ))}
      </div>
    </div>
  );
}
