

export default function About() {
return (
    <div>
        <div className="text-center">
            <h1 className="text-4xl italic font-bold py-9">About Us</h1>
        </div>
        <div className="px-9 md:px-22 py-9 flex flex-col md:flex-row gap-9 md:gap-14">
            <img className="md:w-88 rounded-2xl" src="./images/unnamed (1).jpg" alt="" />
            <div className="flex flex-col gap-4 pt-12 text-sm text-gray-700 font-medium md:w-122">
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla eos vel est corporis
                asperiores facilis aperiam! Sunt suscipit rem repellendus nesciunt consequatur, 
                impedit excepturi tempora hic veritatis incidunt iste obcaecati!</p>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla eos vel est corporis
                asperiores facilis aperiam! Sunt suscipit rem repellendus nesciunt consequatur, 
                impedit excepturi tempora hic veritatis incidunt iste obcaecati!</p>
            </div>
        </div>
    </div>
)
}
