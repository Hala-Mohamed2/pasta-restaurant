import { FaFacebookSquare } from "react-icons/fa";
import { SiInstagram } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6";
import { TfiYoutube } from "react-icons/tfi";


export default function Footer() {
return (
    <div className="bg-black text-white flex items-center justify-center gap-4 flex-col py-6">
        <div className="flex gap-6">
            <FaFacebookSquare />
            <SiInstagram />
            <FaLinkedin />
            <TfiYoutube />
        </div>
        <p className="text-white text-[12px] px-2 md:px-0 ">© 2026. All rights reserved Made by || <strong>Hala Mohammed</strong></p>
    </div>
)
}
