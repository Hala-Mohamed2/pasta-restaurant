
const items = [
    {
        img:'./images/images (2).jpg',
        title:'Pesto Pasta',
        price:'$17.00',
    },
    {
        img:'./images/images (3).jpg',
        title:'Shrimp Alfredo',
        price:'$30.00',
    },
    {
        img:'./images/images (4).jpg',
        title:'Tomato Basil Pasta',
        price:'$15.00',
    },
    {
        img:'./images/images (5).jpg',
        title:'Spaghetti Bolognese',
        price:'$14.00',
    },
    {
        img:'./images/images (15).jpg',
        title:'Four Cheese Pasta',
        price:'$18.00',
    },
    {
        img:'./images/images (10).jpg',
        title:'Beef Pasta',
        price:'$10.00',
    },

]



export default function Menu() {
return (
    <div>
        <div className="text-center py-12">
            <h1 className="text-3xl italic font-bold">Our Menu</h1>
        </div>

        <div className="grid grid-cols-1 gap-9 md:grid-cols-3 py-9 px-9 md:px-19">
            {items.map((item,index)=>(
                <div key={index} className="bg-white shadow-2xl shadow-gray-300 md:w-55 pb-9 rounded-md">
                    <img className="w-full md:w-55 h-44 rounded-tl-md rounded-tr-md" src={item.img} alt="" />
                    <h1 className="text-2xl font-medium px-4 py-2">{item.title}</h1>
                    <span className="pl-4 text-gray-600 ">{item.price}</span>
                </div>
            ))}
        </div>
    </div>
)
}
