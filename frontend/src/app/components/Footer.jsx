import Image from "next/image"
import { ICONS, LOGOS } from "../constants/assets"

export default function Footer(){

    const contacts = [
        {
            id: 1,
            icon: ICONS.call,
            title: "Call",
            value: "+91 9486150579",
        },
        {
            id: 2,
            icon: ICONS.whatsapp,
            title: "WhatsApp",
            value: "+91 8667380899",
        },
        {
            id: 3,
            icon: ICONS.mail,
            title: "Mail",
            value: "rithanyafoods@gmail.com",
        },
    ];

    const icons = [
        {
            id: 1,
            icon: ICONS.facebook,
            name: "facebook"
        },

        {
            id: 2,
            icon: ICONS.instagram,
            name: "instagram"
        },

        {
            id: 3,
            icon: ICONS.youtube,
            name: "youtube"
        },

        {
            id: 4,
            icon: ICONS.whatsapp1,
            name: "whatsapp"
        },
    ]
    return(
        <section className="relative pt-12">
            <div className="relative z-10 lg:translate-y-15 mb-6 lg:mb-0">
            <div className="grid md:grid-cols-3 gap-5 max-w-[1100px] mx-auto px-4">

                {contacts.map((contact) => (
                    <div
                       key={contact.id}
                       className="bg-white shadow-md py-8 px-6 h-[150px] flex flex-col
                           items-center justify-center"
                    >
                        <Image
                           src={contact.icon}
                           alt="icon image"
                           width={40}
                           height={40}
                        />

                        <h6 className="mt-3 text-[20px] font-semibold">
                            {contact.title}
                        </h6>

                        <p className="mt-2 text-sm header-font">
                            {contact.value}
                        </p>

                    </div>
                ))}
            </div>
            </div>

            <div className="bg-[#4A322F] min-h-[350px] pt-10 lg:pt-24 text-white">

                <div className="max-w-[1400px] mx-auto px-6 lg:px-10">

                    <div className="flex flex-col gap-10 lg:justify-between lg:flex-row">
                        <div className="mb-2">

                            <h3 className="text-[28px] lg:text-3xl font-semibold mb-6">
                                Ready to Assist
                            </h3>

                            <ul className="space-y-3 text-gray-200 header-font">
                                <li>Track My Order</li>
                                <li>Terms & Condition</li>
                                <li>Privacy Policy</li>
                                <li>Return & Refund Policy</li>
                                <li>FAQ's</li>
                            </ul>
                        </div>

                        <div className="mb-2">
                            <h3 className="text-[28px] lg:text-3xl font-semibold mb-6">
                                Main Menu
                            </h3>

                            <ul className="space-y-3 text-gray-200 header-font">
                                <li>Shop All</li>
                                <li>Our Snacks</li>
                                <li>Festive Gifting</li>
                                <li>Bulk Order</li>
                                <li>About Us</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-[28px] lg:text-3xl font-semibold mb-6">
                                Sign Up and Save
                            </h3>

                            <p className="text-gray-200 header-font">
                                Join Our Newsletter for Updates & Offers
                            </p>

                            <div className="mt-8 border-b border-gray-300 flex items-center pb-3 header-font
                                   max-w-[300px] lg:max-w-none"
                                >
                                <input
                                type="email"
                                placeholder="Enter Your Email"
                                className="
                                    flex-1
                                    bg-transparent
                                    outline-none
                                    placeholder:text-gray-300
                                "
                                />

                                <Image
                                src={ICONS.mail}
                                alt="mail"
                                width={20}
                                height={20}
                                className="invert"
                                />
                            </div>
 
                            <div className="flex mt-7 gap-5">
                             
                             {icons.map((icon) => (

                                <Image 
                                src={icon.icon}
                                alt={icon.name}
                                width={30}
                                height={30}
                                />

                              ))}
                                
                            </div>
                        </div>

                        <div className="mt-2 lg:mt-0">
                            <div className="flex justify-center">
                            <Image
                                src={LOGOS.logo}
                                alt="logo"
                                width={90}
                                height={90}
                            />
                            </div>

                            <h3 className="text-xl lg:text-2xl font-semibold mt-5 text-center lg:text-left">
                                Rithanya Food Products and Exports
                            </h3>
                            <div className="flex gap-2 mt-4 justify-center lg:justify-start">
                            <Image
                               src={ICONS.location}
                               alt="location_icon"
                               width={25}
                               height={25} 
                               
                             />
                            <p className="text-gray-200 header-font text-center lg:text-left">
                                6/1033, Thillai Nagar Trichy Road,
                                Namakkal - 637002.
                            </p>
                            </div>
                        </div>

                    </div>
                     
                </div>
                <div className=" mt-8 h-[3px] bg-[#654541]"/>

                <div className="flex flex-col gap-2 py-5 text-sm text-gray-200 header-font text-center
                        lg:flex-row lg:justify-between lg:items-center lg:text-left lg:px-8"
                >
                    <p className="header-font">
                        Copyright © 2025 Rithu's Snacks. All Rights Reserved. 
                    </p>

                    <p className="header-font">
                        Design and Developed By ProZ Solutions LLP.
                    </p>
                </div>
            </div>

        </section>
    )
}