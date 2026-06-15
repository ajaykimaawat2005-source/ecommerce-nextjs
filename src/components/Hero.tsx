"use client";

import React from "react";
import Slider from "react-slick";
import Slide from "./Slide";


const Hero = () => {

    var settings = {
        dots: true,
        infinite: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        pauseOnHover: false,
    };

    const slideData =[
        {
            id: 0,
            img: "/banner1.jpg",
            title: "Trending Item",
            mainTitle: "WOMEN'S LATEST FASHION SALE",
            price: "$20",
             

        },
        {
            id: 2,
            img: "/banner2.jpg",
            title: "Trending Accessories",
            mainTitle: "MODERN SUNGLASSES",
            price: "$15",

        },
        {
            id: 3,
            img: "/banner3.jpg",
            title: "sale offer",
            mainTitle: "NEW FASHION SUMMER SALE",
            price: "$30",

        },
    ]
  return ( 
  <div>
    <div className="  pt-6 lg:pt-0 ">
        <Slider {...settings}>
            {slideData.map ((item) => (
               <Slide
                    key={item.id}
                    img={item.img}
                    title={item.title}
                    price={item.price}
                    mainTitle={item.mainTitle}               /> 
            ))}
        
        </Slider>
    
    </div>
  </div>
  );
};

export default Hero;