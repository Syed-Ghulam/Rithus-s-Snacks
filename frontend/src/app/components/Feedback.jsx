import Image from "next/image"
import { LOGOS,PHOTOS } from "../constants/assets"
export default function Feedback() {

    const reviews = [
        {
            id:1,
            image: PHOTOS.photo1,
            name: "Mrs.Kavi P.,",
            location: "Namakkal, TamilNadu",
            feedback:"Rithu's Snacks are the perfect balance of taste and health. Healthy, tasty, and made with care. This Snacks never disappoint. Every bite feels homemade and fresh!" ,
            bg: "bg-[#F8ECE5]"
        },

         {
            id:2,
            image: PHOTOS.photo2,
            name: "Mr.Muni k.,",
            location: "Salem, TamilNadu",
            bg: "bg-[#DEEBE5]",
            feedback:"Rithu's Snacks are the perfect balance of taste and health. Healthy, tasty, and made with care. This Snacks never disappoint. Every bite feels homemade and fresh!" 
        },

         {
            id:3,
            image: PHOTOS.photo3,
            name: "Mrs.Thenmozhi A.,",
            location: "Chennai, TamilNadu",
            bg:"bg-[#DBEDF5]",
            feedback:"Rithu's Snacks are the perfect balance of taste and health. Healthy, tasty, and made with care. This Snacks never disappoint. Every bite feels homemade and fresh!" 
        },
    ]

    return(
        <section className="py-6 sm:py-10">
            <div className="max-w-[1400px] mx-auto px-4">
                <div className="flex justify-center">
                    <div className="inline-flex flex-col items-center mb-10 sm:mb-16">
                        <h2 className="text-2xl sm:text-4xl lg:text-5xl uppercase tracking-[1px]
                                leading-none text-center"
                        >
                            Savory Moments, Joyful Echoes!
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
                       className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide
                        lg:grid lg:grid-cols-3 lg:overflow-visible">

                {reviews.map((review) => (
                    <div key={review.id}
                         className={`group min-w-full snap-center p-4 ${review.bg} lg:min-w-0
                            lg:min-w-0
                            cursor-pointer
                            transition-all
                            duration-300
                            hover:-translate-y-2
                            hover:shadow-xl
                          `}
                        >

                        <div className="flex items-center gap-4" >

                            <div className="relative h-20 w-20 shrink-0">                              
                            <Image 
                              src={review.image}
                              alt="image"
                              fill
                              className="bg-white rounded-full object-cover
                                    transition-transform
                                    duration-300
                                    group-hover:scale-105
                                 "
                            />
                            </div>
                            <div className="flex-col pl-3">

                            <h6 className="font-semibold text-[#642A1E] text-lg
                                    transition-colors
                                    duration-300
                                    group-hover:text-[#4B1E1E]
                                "
                                >
                                {review.name}
                            </h6>

                            <p className="header-font text-sm">
                                {review.location}
                            </p>

                            </div>
                        </div>

                            <p className="pt-4 feedback-font text-base leading-8">
                                {review.feedback}
                             </p>
                    </div>
                
                ))}
                </div>

                <div>

                </div>
            </div>
        </section>
    )
}