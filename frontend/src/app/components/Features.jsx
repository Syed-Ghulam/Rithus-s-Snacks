import Image from "next/image"
import { ICONS } from "../constants/assets"

export default function Features(){

    const icons = [
        {
            id:1,
            image: ICONS.shipping,
            name:"Fast, Free Shipping",
            footer: "9.00 AM to 10.00 PM"
        },

        {
            id:2,
            image: ICONS.helpLine,
            name:"Dedicated Support",
            footer: "Always Available"
        },

        {
            id:3,
            image: ICONS.payment,
            name:"Secure Payments",
            footer: "Safe Transaction"
        },

        {
            id:4,
            image: ICONS.quality,
            name:"Premeium Quality",
            footer: "Trusted Brands"
        },

        {
            id:5,
            image: ICONS.season,
            name:"Fresh & Seasonal",
            footer: "Inspired by the Seasons"
        }
    ]

    return(
        <section className="py-8">
            <div className="grid lg:grid-cols-5 grid-cols-2 gap-6">

                {icons.map((icon,index) => (
                    
                 <div key={icon.id} 
                   className={`group flex flex-col items-center text-center cursor-pointer
                      ${index === icons.length-1 ? "col-span-2 justify-self-center lg:col-span-1 lg:justify-self-auto" : ""}
                    `} 
                   
                >
                    <Image
                       src={icon.image}
                       alt="icon"
                       width={40}
                       height={40}
                       className="w-9 h-9 md:w-10 md:h-10 transition-all duration-300 group-hover:scale-110"
                    />

                    <p className="mt-3 font-semibold text-[18px] leading-tight transition-colors duration-300 group-hover:text-[#6B2F1D]">
                        {icon.name}
                    </p>

                    <p className="mt-1 text-[14px] header-font text-[#4B1E1E] transition-opacity duration-300 group-hover:opacity-80">
                        {icon.footer}
                    </p>
                </div>
                ))}
               
            </div>
        </section>
    )
}