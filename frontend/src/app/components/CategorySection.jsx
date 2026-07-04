"use client";
import Image from "next/image";
import { useRef,   useEffect, useState } from "react";
import { LOGOS, CATEGORYLOGOS, ICONS } from "../constants/assets";

export default function CategorySection() {

  const sliderRef = useRef(null);
  const animationRef = useRef(null);
  const positionRef = useRef(0);
 
  const categories = [
      {
        id: 1,
        name: "Flavors & Spices",
        image: CATEGORYLOGOS.flavourSpices
      },
      {
        id: 2,
        name: "Sweets",
        image: CATEGORYLOGOS.sweet,
      },
      {
        id: 3,
        name: "Healthy Bites",
        image: CATEGORYLOGOS.bites,
      },
      {
        id: 4,
        name: "Traditional Delights",
        image: CATEGORYLOGOS.traditional,
      },
      {
        id: 5,
        name: "Bakery",
        image: CATEGORYLOGOS.bakery,
      },
      {
        id: 6,
        name: "Chips",
        image: CATEGORYLOGOS.chips,
      },
    ];

  const sliderCategories = [
    ...categories,
    ...categories,
    ...categories,
    ...categories
  ];
useEffect(() => {
  const slider = sliderRef.current;
  const container = slider.parentElement;

  if (!slider || !container) return;

  let lastTime = 0;
  const speed = 50;

  const animate = (time) => {
    if (!lastTime) {
      lastTime = time;
    }

    const delta = time - lastTime;
    lastTime = time;

    positionRef.current += (speed * delta) / 1000;

    const oneSetWidth = slider.scrollWidth / 2;

    if (positionRef.current >= oneSetWidth) {
      positionRef.current -= oneSetWidth;
    }

    container.scrollLeft = positionRef.current;

    animationRef.current =
      requestAnimationFrame(animate);
  };

  animationRef.current =
    requestAnimationFrame(animate);

  return () => {
    cancelAnimationFrame(
      animationRef.current
    );
  };
}, []);

  return (
    <section className="py-6 sm:py-10">
      <div className="max-w-[1400px] mx-auto px-4">
        <div className="flex justify-center">
                 <div className="inline-flex flex-col items-center mb-10 sm:mb-16">
        {/* Heading */}
         <h2 
               className="
                text-2xl
                sm:text-4xl
                lg:text-5xl
                uppercase
                tracking-[1px]
                leading-none
                text-center
              " 
         >
            Explore By Category
         </h2>
          <div className="flex items-center mt-1 w-full">
          <div className="flex-1 h-[2px] bg-[#4B1E1E]" />

          <Image
            src={LOGOS.flower}
            alt="flower"
            width={30}
            height={30}
            className="mx-3 w-7 sm:w-8 md:w-9 h-auto"
          />

          <div className="flex-1 h-[2px] bg-[#4B1E1E]" />
        </div>
        </div>
        </div>
 

        {/* Slider */}
        <div className="flex items-center gap-3 md:gap-6">

          {/* Left Button */}
          <button
            onClick={() => {
              positionRef.current -= 200;

              if(positionRef.current <0){
                positionRef.current =0;
              }
            }}
            className="h-7 w-7 md:h-8 md:w-8 rounded flex items-center justify-center shrink-0 cursor-pointer
                hover:scale-110
                transition-transform
                duration-300
              "
          >
            <Image 
              src={ICONS.rightButton}
              alt="left button"
              width={70}
              height={70}
              className="w-full h-auto rotate-180"
            />
          </button>

          {/* Categories */}
          <div className="flex-1 overflow-hidden">
            <div 
              ref={sliderRef}
              className="flex w-max gap-5 whitespace-nowrap"
            >
              {sliderCategories.map((category, index) => (
                 <div 
                   key={index}
                   className=" group flex flex-col items-center shrink-0 cursor-pointer"
                 >
                   <div className="h-20 w-20 sm:h-24 sm:w-24 md:h-28 md:w-28 lg:h-36 lg:w-36 rounded-full overflow-hidden
                          transition-all
                          duration-300
                          group-hover:shadow-xl
                          group-hover:-translate-y-2
                        "
                   >
                      <Image 
                        src={category.image}
                        alt={category.name}
                        width={140}
                        height={140}
                        className="object-contain transition-transform duration-300 group-hover:scale-110"
                      />
                   </div>

                   <p className="mt-3 text-center text-xs sm:text-sm md:text-base font-medium
                            transition-colors
                            duration-300
                            group-hover:text-[#8B4513]
                         "
                   >
                    {category.name}
                   </p>
                 </div>
              ))}
            </div>
          </div>

          {/* Right Button */}
          <button
            onClick={()=> {
              positionRef.current += 200;
            }}
            className="h-8 w-8 rounded flex items-center justify-center shrink-0 cursor-pointer
                hover:scale-110
                transition-transform
                duration-300
              "
          >
            <Image 
              src={ICONS.rightButton}
              alt="right button"
              width={70}
              height={70}
              className="w-full h-auto"
            />
          </button>

        </div>
      </div>
    </section>
  );
}