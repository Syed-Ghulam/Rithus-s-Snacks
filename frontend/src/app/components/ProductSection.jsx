"use client";
import { getProducts } from "../services/productService";
import Image from "next/image";
import {useState, useEffect} from "react";
import { SNACKSLOGOS, LOGOS, ICONS } from "../constants/assets";

export default function ProductSection() {

  const [products, setProducts] = useState([]);
  const [selectedWeight, setSelectedWeight] = useState({});
  const [wishlist, setWishList] = useState({});
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    fetchProducts();
  },[]);

  const fetchProducts = async () => {
    try{
      const data = await getProducts();

      setProducts(data);
    } catch (error) {

      console.log(error);

    }
  };
  
  // const products = [
  //   {
  //     id: 1,
  //     productName: "Thenkuzhal Murukku",
  //     image: SNACKSLOGOS.thenkuzhal_murukku,
  //     discount: 10,
  //     price50g: 45,
  //     price100g: 60,
  //   },
  //   {
  //     id: 2,
  //     productName: "Special Butter Murukku",
  //     image: SNACKSLOGOS.special_butter_murukku,
  //     discount: 10,
  //     price50g: 45,
  //     price100g: 50,
  //   },
  //   {
  //     id: 3,
  //     productName: "Special Spicy Chips",
  //     image: SNACKSLOGOS.special_spicy_chips,
  //     discount: 10,
  //     price50g: 45,
  //     price100g: 50,
  //   },
  //   {
  //     id: 4,
  //     productName: "Special Kai Murukku",
  //     image: SNACKSLOGOS.kai_murukku,
  //     discount: 10,
  //     price50g: 45,
  //     price100g: 50,
  //   },
  //   {
  //     id: 5,
  //     productName: "Special Mihidana Laddu",
  //     image: SNACKSLOGOS.laddu,
  //     discount: 10,
  //     price50g: 45,
  //     price100g: 50,
  //   },
  //   {
  //     id: 6,
  //     productName: "Spicy Mixture",
  //     image: SNACKSLOGOS.mixture,
  //     discount: 10,
  //     price50g: 45,
  //     price100g: 50,
  //   },
  //   {
  //     id: 7,
  //     productName: "Sweet Jalebi",
  //     image: SNACKSLOGOS.jalebi,
  //     discount: 10,
  //     price50g: 45,
  //     price100g: 50,
  //   },
  //   {
  //     id: 8,
  //     productName: "Special Special Palkova",
  //     image: SNACKSLOGOS.palkova,
  //     discount: 10,
  //     price50g: 45,
  //     price100g: 50,
  //   },
  // ];

  const visibleProducts = showAll ? products : products.slice(0, 4);

  return (
    <section className="py-12">
      <div className="max-w-[1400px] mx-auto px-4">
        {/* Heading */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex flex-col items-center">
          <h2
            className="
              text-2xl
              sm:text-4xl
              lg:text-5xl
              uppercase
              text-center
              leading-none
            "
          >
            Better snacking starts here!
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

        {/* Products Grid */}
        <div
          className="
            grid
            grid-cols-2
            md:grid-cols-3
            lg:grid-cols-4
            gap-6
          "
         >
          {visibleProducts.map((product) => {
            const activeWeight =
              selectedWeight[product.productId] || "100g";

            const price =
              activeWeight === "50g"
                ? product.price50g
                : product.price100g;

         return (
            <div key={product.productId} 
                 className="group transition-all duration-300"
            >
              {/* Product Image */}
              <div className="relative overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.productName}
                  width={300}
                  height={300}
                  className="
                    w-full
                    h-[240px]
                    md:h-[260px]
                    object-cover
                    transition-transform
                    duration-300
                    group-hover:scale-105
                  "
                />

                {/* Discount */}
                <div
                  className="
                    absolute
                    top-2
                    bg-red-600
                    text-white
                    text-[10px]
                    font-semibold
                    px-2
                    py-1
                  "
                >
                  {product.discount}% OFF
                </div>

                {/* Wishlist */}
                <button
                  onClick={() => 
                    setWishList((prev) => ({
                      ...prev,
                      [product.productId]: !prev[product.productId],
                    }))
                  }
                  className={`
                    absolute
                    top-2
                    right-2
                    h-8
                    w-8
                    rounded-full
                    bg-white/40
                    flex
                    items-center
                    justify-center
                    cursor-pointer
                    hover:scale-110
                    transition-transform
                    duration-300
                   
                  `}
                >
                 <Image 
                   src={ wishlist[product.productId] ? ICONS.wishlist_red : LOGOS.wishlist}
                   alt="wishlist"
                   width={18}
                   height={18}
                   className="w-[18px] h-[18px]"
                 />
                </button>
              </div>

              {/* Name + Weight */}
              <div className="flex justify-between mt-3 min-h-[60px] gap-2">
                <h3
                  className="
                    uppercase
                    text-[13px]
                    md:text-[15px]
                    font-semibold
                    leading-[22px]
                    max-w-[140px]
                    min-h-[40px]
                    transition-colors
                    duration-300
                    group-hover:text-[#6B2F1D]
                  "
                >
                  {product.productName}
                </h3>

                <div className="flex flex-col items-end shrink-0">
                  <div className="flex gap-1">
                  <button 
                  onClick={() => 
                    setSelectedWeight((prev) => ({
                      ...prev,
                      [product.productId]: "50g",
                    }))
                  }
                  className={`px-2 py-[2px] text-[10px] font-medium
                    border cursor-pointer transition-all duration-300 hover:scale-105 ${
                      activeWeight === "50g" 
                      ? "bg-[#6B2F1D] text-white border-[#6B2F1D]"
                      : "bg-white text-[#6B2F1D] border-[#6B2F1D]"  
                    }`} 
                    >
                      50g
                    </button>
                
                  <button
                    onClick={() =>
                      setSelectedWeight((prev) => ({
                        ...prev,
                        [product.productId]: "100g",
                      }))
                    }
                    className={`
                      px-2
                      py-[2px]
                      text-[10px]
                      font-medium
                      border
                      cursor-pointer
                      transition-all
                      duration-300
                      hover:scale-105
                      ${
                        activeWeight === "100g"
                          ? "bg-[#6B2F1D] text-white border-[#6B2F1D]"
                          : "bg-white text-[#6B2F1D] border-[#6B2F1D]"
                      }
                    `}
                  >
                    100g
                  </button>
              </div>
               <div className="flex gap-2 mt-2">
                    <p className="font-semibold text-[12px]">
                      ₹{product.price50g}.00
                    </p>

                    <p
                      className="
                        text-gray-400
                        line-through
                        text-[12px]
                      "
                    >
                      ₹50.00
                    </p>
                  </div>
              </div>
              
              </div>

              {/* Button */}
              <div className="w-full flex justify-end">
              <button
                className="
                  w-[70%]
                  h-[40px]
                  bg-[#F5BE0B]
                  mt-4
                  block
                  uppercase
                  font-semibold
                  text-sm
                  hover:bg-[#e7b208]
                  hover:scale-105
                  transition-all
                  duration-300
                  cursor-pointer
                "
              >
                Add To Cart
              </button>
              </div>
            </div>
          );
         })}
        </div>
        <div className="flex justify-center mt-12">
          <button
             onClick={()=>
              setShowAll(!showAll)
             }
             className="flex items-center gap-2 bg-[#6B2F1D] text-white px-8
                     py-3 rounded-full text-sm cursor-pointer hover:bg-[#5a2518] hover:scale-105 duration-300 transition-all"
          >
            <Image
               src={ICONS.view_all}
               alt="view_all"
               width={16}
               height={16}
            />
            <p className="header-font">
            {showAll ? "Show Less" : "View All"}
            </p>
          </button>
        </div>
      </div>
    </section>
  );
}