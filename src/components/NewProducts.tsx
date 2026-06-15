import React from "react";
import ProductCard from "./ProductCard";


const ProductsData = [
  {
    img: "/jacket1.jpg",
    title: "Jacket",
    desc: "Men Yarn Fleece Full-Zip Jacket",
    rating: "4",
    price: "45.00",
  },
  {
        img:"/skrit.jpg",
        title:"Skirt",
        desc:"Black Floral Wrap Midi Skirt",
        rating:"5",
        price:"55.00",       
    },
     {
        img:"/party.jpg",
        title:"Party wear",
        desc:"Woman's Party Wear shoes",
        rating:"3",
        price:"25.00",       
    },
    {
        img:"/shirt.jpg",
        title:"Shirt",
        desc:"Pure Garment Dyed Cootton shirt",
        rating:"4",
        price:"45.00",       
    },
    {
        img:"/sport.jpg",
        title:"Sport",
        desc:"Trekking & Running Shoes-black",
        rating:"3",
        price:"58.00",       
    },
    {
        img:"/party1.jpg",
        title:"Party wear",
        desc:"Woman's Party Wear white shoes",
        rating:"4",
        price:"30.00",       
    },
     {
        img:"/watch1.jpg",
        title:"Watch",
        desc:"Smart Watches vital 'plus",
        rating:"4",
        price:"100.00",       
    },
     {
        img:"/watch2.jpg",
        title:"Watch",
        desc:"Pocket Watch Leather Pouch",
        rating:"4",
        price:"120.00",       
    },
  
];

const NewProducts = () => {
  return (
    <div className="container mx-auto px-4  pt-16">
      <h2 className="font-medium text-2xl pb-4">
        New Products
      </h2>

      <div className="grid grid-cols-1 place-items-center  sm:none  sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-6  xl:gap-y-10">
        {ProductsData.map((item, index) => (
          <ProductCard
            key={index}
            img={item.img}
            title={item.title}
            desc={item.desc}
            rating={Number (item.rating)}
            price={item.price}
          />
        ))}
      </div>
    </div>
  );
};

export default NewProducts;



