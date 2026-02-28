import { Link } from "react-router-dom";
import { IoMenu } from "react-icons/io5";
import { useState } from "react";


export default function Header() {

    const [show , setShow] = useState(false); 
return (
    <div className="relative bg-black text-white md:flex items-center justify-between py-2 px-9 md:px-16">
        <div className="bg-black flex items-center justify-between w-full md:w-[50%]">
            <div >
                <img className="w-12 h-12 object-cover object-center rounded-full bg-black" src="./images/images (9).jpg" alt="" />
                <h3 className="italic uppercase font-medium">Pasta</h3>
            </div>
            <IoMenu size={22} className="flex cursor-pointer md:hidden" onClick={()=> setShow(!show)}/>
        </div>
        <div className="hidden md:flex items-center gap-8">
            <Link to='/'>Home</Link>
            <Link to='/menu'>Menu</Link>
            <Link to='/about'>About Us</Link>
            <Link to='/contact'>Contact</Link>
        </div>
        {show&&(
            <div className="w-[80%]">
                <div className="absolute flex flex-col gap-6 top-25 text-center py-6 bg-black mx-auto w-[80%] z-40 md:hidden">
                    <Link to='/'>Home</Link>
                    <Link to='/menu'>Menu</Link>
                    <Link to='/about'>About Us</Link>
                    <Link to='/contact'>Contact</Link>
                </div>
            </div>
        )}
    </div>
)
}
