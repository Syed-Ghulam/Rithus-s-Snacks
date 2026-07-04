"use client";

import Image from "next/image";
import { ICONS, LOGOS } from "../constants/assets";
import {useState} from "react";

export default function HeroSlider() {

  const banners = [
    LOGOS.hero_banner,
    LOGOS.banner,
    LOGOS.hero_banner
  ]

  const [currentIndex, setCurrentIndex] = useState(0);
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % banners.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + banners.length)% banners.length)
  }

  return (
    <section className="relative w-full">

        <button
          onClick={prevSlide}
          className="absolute left-1 sm:left-2 md:left-4 lg:left-6 top-1/2 -translate-y-1/2 z-10 cursor-pointer
              hover:scale-110
              transition-transform
              duration-300
            "
        >
           <Image
             src={ICONS.leftButton}
             alt="left button"
             width={50}
             height={50}
             className="w-6 sm:w-8 md:w-10 lg:w-12 h-auto"
           />
        </button>

        <Image
          src={banners[currentIndex]}
          alt="Hero Banner"
          width={1366}
          height={623}
          priority
          className="w-full h-auto block"
        />

        <button
           onClick={nextSlide}
           className="absolute right-1 sm:right-2 md:right-4 lg:right-6 top-1/2 -translate-y-1/2 z-10 cursor-pointer
              hover:scale-110
              transition-transform
              duration-300
            "
         >
          <Image
            src={ICONS.leftButton}
            alt="right button"
            width={50}
            height={50}
            className="w-6 sm:w-8 md:w-10 lg:w-12 h-auto rotate-180"
          />
        </button>

        
     
    </section>
  );
}