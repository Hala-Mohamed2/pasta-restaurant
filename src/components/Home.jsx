

export default function Home() {
return (
    <div className="relative home h-[87vh] w-full ">
        <div className="bg-black absolute inset-0 text-center md:text-left opacity-50 z-10  pt-26 md:px-22">
            <h1 className="italic text-4xl font-bold text-white z-20 ">PASTA</h1>
            <p className="text-white font-medium uppercase text-4xl pt-9">pasta to fit any taste</p>
            <button className="text-white border-2 border-gray-200 py-2 px-9 mt-9 font-bold cursor-pointer hover:bg-white hover:text-black">Order</button>
        </div>
    </div>
)
}
