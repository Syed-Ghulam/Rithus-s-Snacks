import Image from "next/image"
import { LOGOS } from "../constants/assets"
export default function Banner() {
    return(
        <div>
            <Image 
            src={LOGOS.banner}
            alt="banner"
            width={0}
            height={0}
            className="w-full"
            />
        </div>
    )
};