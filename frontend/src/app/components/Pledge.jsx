import Image from "next/image"
import { LOGOS, PLEDGELOGOS } from "../constants/assets"
export default function Pledge() {

    const pledges = [
  {
    id: 1,
    name: "Vegan",
    icon: PLEDGELOGOS.vegen,
    
  },
  {
    id: 2,
    name: "No Reuse Oil",
    icon: PLEDGELOGOS.reuseOil,
    
  },
  {
    id: 3,
    name: "Rich in Protein",
    icon: PLEDGELOGOS.protein,
    
  },
  {
    id: 4,
    name: "Gluten Free",
    icon: PLEDGELOGOS.gluten,
    
  },
  {
    id: 5,
    name: "No Preservatives",
    icon: PLEDGELOGOS.preservatives,
    
  },
  {
    id: 6,
    name: "No Refined Sugar",
    icon: PLEDGELOGOS.sugar,
    
  },
];
    return(
        <section className="py-6 sm:py-10">
            <div className="max-w-[1400px] mx-auto px-4">
                <div className="flex justify-center">
                    <div className="inline-flex flex-col items-center mb-10 sm:mb-16">
                        <h2 className="text-2xl sm:text-4xl lg:text-5xl uppercase tracking-[1px]
                             leading-none text-center"
                        >
                            our wholesome food pledge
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

                <div
                    className="
                        grid
                        grid-cols-2
                        sm:grid-cols-3
                        lg:grid-cols-6
                        gap-y-10
                        gap-x-6
                    "
                    >
                    {pledges.map((pledge) => (
                        <div
                        key={pledge.id}
                        className="
                            group
                            flex
                            flex-col
                            items-center
                            cursor-pointer
                        "
                        >
                            <Image
                            src={pledge.icon}
                            alt={pledge.name}
                            width={140}
                            height={140}
                            className="
                                w-[110px]
                                sm:w-[120px]
                                md:w-[140px]
                                h-auto
                                transition-all
                                duration-300
                                group-hover:scale-105
                                group-hover:-translate-y-2
                            "
                            />

                        {/* Text */}
                        <p
                            className="
                                mt-1
                                text-center
                                text-sm
                                md:text-base
                                font-medium
                                transition-colors
                                duration-300
                                group-hover:text-[#6B2F1D]
                              "
                        >
                            {pledge.name}
                        </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}