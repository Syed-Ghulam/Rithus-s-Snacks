import Image from "next/image"
import { LOGOS, TraditionLogos } from "../constants/assets"

export default function Tradition(){

    const images = [
        {
            id:1,
            name:"Seasonal Mittai",
            image:TraditionLogos.logo1
        },

        {
            id:2,
            name:"Mota Mixture",
            image:TraditionLogos.logo2
        },

        {
            id:3,
            name:"Sugar Free",
            image:TraditionLogos.logo3
        },

        {
            id:4,
            name:"Ribbon Murukku",
            image:TraditionLogos.logo4
        },

        {
            id:5,
            name:"Kadalai Mittai",
            image:TraditionLogos.logo5
        },

        {
            id:6,
            name:"Onion Murukku",
            image:TraditionLogos.logo6
        },
    ]
    return(
        <section className="py-6 sm:py-10">
            <div className="max-w-[1600px] mx-auto px-6">
                <div className="flex justify-center">
                    <div className="inline-flex flex-col items-center mb-10 sm:mb-16">
                        <h2 className="text-2xl sm:text-4xl lg:text-5xl uppercase tracking-[1px]
                             leading-none text-center">
                            When Tradition Meets Gourmet Excellence
                        </h2>
                        <div className="flex items-center mt-1 w-full">
                            <div className="flex-1 h-[2px] bg-[#4B1E1E]"/>

                                <Image 
                                  src={LOGOS.flower}
                                  alt="flower"
                                  width={30}
                                  height={30}
                                  className="mx-3 w-7 sm:w-8 md:w-9 h-auto"
                                />

                            <div className="flex-1 h-[2px] bg-[#4B1E1E]"/>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col gap-3 lg:flex-row  lg:justify-center">

                    {/*left card*/}
                    <div className="grid grid-cols-2 gap-3 lg:flex lg:flex-col">
                        
                            <Image
                               src={images[0].image}
                               alt={images[0].name}
                               width={500}
                               height={300}
                               className="w-full h-auto transition-all duration-300 hover:scale-[1.02]"
                            />
                        
                            <Image
                               src={images[1].image}
                               alt={images[1].name}
                               width={500}
                               height={300}
                               className="w-full h-auto transition-all duration-300 hover:scale-[1.02]"
                            />
                        
                    </div>
                  {/*center card*/}  
                    <div className="flex">
                        <Image
                           src={images[2].image}
                           alt={images[2].name}
                           width={610}
                           height={600}
                           className="w-full h-auto transition-all duration-300 hover:scale-[1.02]"
                        />

                    </div>

                    <div className="grid grid-cols-3 lg:flex lg:flex-col gap-3 ">
           
                            <Image
                              src={images[3].image}
                              alt={images[3].name}
                              width={220}
                              height={210}
                              className="w-full h-auto transition-all duration-300 hover:scale-[1.02]"
                            />


                     
                            <Image
                              src={images[4].image}
                              alt={images[4].name}
                              width={220}
                              height={210}
                              className="w-full h-auto transition-all duration-300 hover:scale-[1.02]"
                            />
                  

                     
                            <Image
                              src={images[5].image}
                              alt={images[5].name}
                              width={220}
                              height={210}
                              className="w-full h-auto transition-all duration-300 hover:scale-[1.02]"
                            />
                      </div>
                    </div>
                </div>
            
        </section>
    )
}