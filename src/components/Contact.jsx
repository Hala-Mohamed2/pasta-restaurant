

export default function Contact() {
return (
    <div className="flex flex-col md:flex-row gap-8 w-full h-full">
        <div className="md:w-1/2 md:h-[85vh]">
            <img className="w-full h-full" src="./images/unnamed (2).jpg" alt="" />
        </div>
        <div className="md:w-1/2 md:pt-22 pr-19">
            <h1 className="italic pl-6 md:pl-0 font-bold text-3xl">Contact Us</h1>
            <form className="pt-9 pl-6 md:pl-0 flex flex-col gap-6">
                <div className="flex flex-col border-b-2 border-gray-400">
                    <label className="font-medium">Full name</label>
                    <input type="text" placeholder="Your Full Name" className="focus:outline-none p-2 text-sm"/>
                </div>
                <div className="flex flex-col border-b-2 border-gray-400">
                    <label className="font-medium">Email Address</label>
                    <input type="text"placeholder="Your Email Address" className="focus:outline-none p-2 text-sm" />
                </div>
                <div className="flex flex-col border-b-2 border-gray-400">
                    <label className="font-medium">Message</label>
                    <textarea name="" id="" placeholder="Your Message" className="focus:outline-none p-2 text-sm"></textarea>
                </div>
                
            </form>
            <button className="bg-gray-900 text-white font-bold py-1 px-8 my-6 ml-6 md:ml-0 cursor-pointer">Send</button>
        </div>
    </div>
)
}
