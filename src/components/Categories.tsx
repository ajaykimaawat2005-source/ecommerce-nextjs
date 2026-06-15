
import React from "react";

import {
    FaTshirt,
    FaFemale,
    FaGem,
    FaClock,

    
}
from "react-icons/fa";
import { GiRunningShoe } from "react-icons/gi";
import { MdOutlineLocalOffer } from "react-icons/md";

const categories =[
    {
        icon:<FaTshirt size={30} />,
        title:"Men"
    },
    {
        icon:<FaFemale size={30} />,
        title:"Women",
    },
    {
        icon:<GiRunningShoe size={30} />,
        title:"Shoes"
    },
    {
        icon:<FaClock size={30} />,
        title:"Watch"
    },
    {
        icon:<FaGem size={30} />,
        title:"Jewllry"
    },
    {
        icon:<MdOutlineLocalOffer size={30} />,
        title:"Perfume"
    },
    
];

const Categories = () => {
    return(
        <section className="max-w-[1400px] mx-auto px-4 pt-16">
            <h2 className="text-2xl font-semibold mb-6">
                Categories
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                {categories.map((item, index) =>( 
               <div 
               key={index}
               className="border border-gray-200 rounded-xl p-6 flex flex-col items-center gap-3 cursor-pointer
               hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="text-[#ff8f9c]">
                    {item.icon}
                </div>
                <h3 className="font-medium">
                    {item.title}
                </h3>
               </div>
                ))}
            </div>
        </section>
    );
};

export default Categories;