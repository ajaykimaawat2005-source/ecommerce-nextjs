import React from "react";

interface propsType {
    img: string;
    title: string;
    mainTitle: string;
    price: string;
}

const Slide: React.FC<propsType> = ({img, title, mainTitle, price}) => {
    return (
        
        <div className="relative mx-2 sm:mx-4 lg:mx-10 my-5 overflow-hidden rounded-xl">
  <div className="absolute top-1/2 left-4 sm:left-10 -translate-y-1/2 max-w-[280px] sm:max-w-[400px] z-10 space-y-3">
    <h3 className="text-[#ff8f9c] font-semibold text-[20px] sm:text-[24px] lg:text-[28px]" >{title}</h3>
              <h2 className="text-black text-[20px] sm:text-[30px] lg:text-[44px] font-bold leading-tight">{mainTitle}</h2>
                <h3 className=" text-[24px]  text-gray-500">
                    starting at <b className="text-[20px] md:text-[24px] lg:text-[30px]">{price}</b>.00
                </h3>
                <div className="bg-[#ff8f9c]  text-white text-[14px] md:text-[16px] p-2 px-4 rounded-lg inline-block cursor-pointer hover:bg-black">
                    Shop Now
                </div>
  </div>

  <img
    src={img}
    alt="banner"
    className="w-full h-[250px] sm:h-[400px] lg:h-[550px] rounded-xl object-cover"
  />
</div>
    );
};

export default Slide;