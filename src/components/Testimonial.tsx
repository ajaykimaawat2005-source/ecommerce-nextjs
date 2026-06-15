import React from "react";

const Testimonial= () => {
    return (
    <div>
        <div className="max-w-[1400px] mx-auto pt-16 ">
            <h2 className="font-medium text-2xl pb-4"> Testimonials</h2>
            <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6 ">
            <div className="border border-gray-300 h-115  rounded-2xl p-6 ">
                <div className="text-center flex flex-col items-center gap-1">
                    <img
                    className="rounded-full h-20 w-20 object-cover   inline-block"
                    src ="/user.jpg"
                   
                    alt="dp" />

                    <h2 className="text-gray-500 font-black text-[20px]">Elsa Doe</h2>
                    <p>CEO & Founder Invision</p>
                    <img
                    className="max-w-[200px] m-1  text-gray-500"
                    src ="/quotes.jpg"
                    width={30}
                    height={30}
                    alt="quotes"
                    />
                    <p className="max-w-[200px] text-gray-500">
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Architecto quas ad voluptatum velit deserunt maxime .
                    </p>
                </div>
                    
            </div>
            <div className="bg-[url('/ctabanner.jpg')] bg-cover bg-center min-h-[300px] lg:min-h-[460px] rounded-2xl grid place-items-center">
      
            <div className="bg-[#ede8e8ab] w-[350px] sm:min-w-[200px] md:w-[475px] rounded-xl py-8 sm:px-2 grid place-items-center gap-3">
                <button className="bg-black text-white p-2 rounded-md cursor-pointer hover:bg-[#ff8f9c]">
                25% DISCOUNT
                </button>
                <h2 className="font-extrabold text-2xl text-[#272727]"> Summer Collection</h2>
                <p className="text-gray-500 text-[20px]">
                    Starting @ $20 <b>Shop Now</b>
                </p>
            </div>
            </div>
            </div>
        </div>
    </div>
    


        
)
}
export default Testimonial