"use client";

import { useState } from "react";
import Image from "next/image";
import { LOGOS, ICONS } from "../constants/assets";
import NavButton from "./NavButton";


export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full bg-white shadow-sm relative header-font">
     <div className="max-w-[1400px] mx-auto h-20 sm:h-24 px-2 sm:px-4 md:px-8 flex items-center justify-between">

        {/* Left Section */}
        <div className="flex items-center gap-1 sm:gap-2 md:gap-3">
          <Image
            src={LOGOS.logo}
            alt="logo"
            width={100}
            height={100}
            priority
            className="w-[55px] sm:w-[65px] md:w-[80px]
                    hover:scale-105 transition-transform duration-300
            "
          />

          {/* Mobile Title */}
            <Image
            src={LOGOS.mobileTitle}
            alt="mobile title"
            width={120}
            height={40}
            priority
            className="block md:hidden w-[95px] sm:w-[120px]
                  hover:scale-105 transition-transform duration-300
            "
            />

          {/* Desktop Title */}
          <Image
            src={LOGOS.title}
            alt="title"
            width={150}
            height={60}
            priority
            className="hidden md:block
                hover:scale-105 transition-transform duration-300
            "
          />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          <NavButton
            text="Shop All"
            icon={ICONS.drop_icon}
          />

          <NavButton
            text="Our Snacks"
            icon={ICONS.drop_icon}
          />

          <NavButton text="Festive Gifting" />
          <NavButton text="Bulk Order" />
          <NavButton text="About Us" />
        </nav>

        {/* Right Section */}
        <div className="flex items-center gap-2 sm:gap-3 md:gap-5">

          <button className="
                cursor-pointer
                hover:scale-110
                transition-transform
                duration-300
              ">
            <Image
              src={ICONS.search}
              alt="search"
              width={18}
              height={18}
              className="w-[16px] sm:w-[18px] md:w-[20px]"
            />
          </button>

          <button className="
                cursor-pointer
                hover:scale-110
                transition-transform
                duration-300
              ">
            <Image
              src={ICONS.user}
              alt="user"
              width={18}
              height={18}
              className="w-[16px] sm:w-[18px] md:w-[20px]"
            />
          </button>

          <button className="
                cursor-pointer
                hover:scale-110
                transition-transform
                duration-300
              ">
            <Image
              src={ICONS.wishlist}
              alt="wishlist"
              width={18}
              height={18}
              className="w-[16px] sm:w-[18px] md:w-[20px]"
            />
          </button>

          <button className="
                cursor-pointer
                hover:scale-110
                transition-transform
                duration-300
              ">
            <Image
              src={ICONS.cart}
              alt="cart"
              width={18}
              height={18}
              className="w-[16px] sm:w-[18px] md:w-[20px]"
            />
          </button>

          {/* Hamburger */}
          <button
            className="
                lg:hidden
                cursor-pointer
                hover:scale-110
                transition-transform
                duration-300
              "
            onClick={() => setIsOpen(!isOpen)}
          >
            <Image 
            src={ICONS.menu}
            alt="menu"
            width={22}
            height={22}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden fixed right-4 bg-white shadow-lg rounded-lg z-50">
          <nav className="flex flex-col p-5 gap-5">
            <NavButton
              text="Shop All"
              icon={ICONS.drop_icon}
            />

            <NavButton
              text="Our Snacks"
              icon={ICONS.drop_icon}
            />

            <NavButton text="Festive Gifting" />
            <NavButton text="Bulk Order" />
            <NavButton text="About Us" />
          </nav>
        </div>
      )}
    </header>
  );
}