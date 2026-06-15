import React from "react";
import { AiFillStar, AiOutlineStar } from "react-icons/ai";


interface propsType {
    img: string;
    title: string;
    desc: string;
    rating: number;
    price: string;
}

const ProductCard: React.FC<propsType> = ({
    img,
    title, 
    desc, 
    rating, 
    price, 
    }) => {
    
   const generateRating = (rating: number) => {
    switch (rating) {
        case 1:
            return (
                <div className="flex gap-1 text-[20px] text-[#ff9529]">
                    <AiFillStar/>
                    <AiOutlineStar/>
                    <AiOutlineStar/>
                    <AiOutlineStar/>
                    <AiOutlineStar/>

                </div>

            );
            case 2:
            return (
                <div className="flex gap-1 text-[20px] text-[#ff9529]">
                    <AiFillStar/>
                    <AiFillStar/>
                    <AiOutlineStar/>
                    <AiOutlineStar/>
                    <AiOutlineStar/>

                </div>

            );
            case 3:
            return (
                <div className="flex gap-1 text-[20px] text-[#ff9529]">
                    <AiFillStar/>
                    <AiFillStar/>
                    <AiFillStar/> 
                    <AiOutlineStar/>
                    <AiOutlineStar/>

                </div>

            );
            case 4:
            return (
                <div className="flex gap-1 text-[20px] text-[#ff9529]">
                    <AiFillStar/>
                    <AiFillStar/>
                    <AiFillStar/>
                    <AiFillStar/>
                    <AiOutlineStar/>

                </div>

            );
            case 5:
            return (
                <div className="flex gap-1 text-[20px] text-[#ff9529]">
                    <AiFillStar/>
                    <AiFillStar/>
                    <AiFillStar/>
                    <AiFillStar/>
                    <AiFillStar/>
            

                </div>

            );

         default:   
            return null;   
    }
   };    



    return (
        <div className="p-4 border border-gray-200 rounded-xl w-full h-auto ">
            <div>
                <img className= "w-full h-[300px] sm:h-[250px] object-cover" 
                src={img} 
                width={200} 
                height={300} 
                alt={title} />
            </div>
            <div className="space-y-2  pt-3 ">
                <h2 className="text-[#ff8f9c] font-medium uppercase">{title}</h2>
                <p className="text-gray-500 min-h-[48px]">  {desc}</p>
                <div>{generateRating(Number(rating))}</div>
                <div className="font-bold flex gap-4">${price} 
                    <del className="text-gray-500 font-normal">${parseInt(price)+ 50}.00</del>
                </div>

                

            </div>
        </div>
        
    );
};

export default ProductCard;