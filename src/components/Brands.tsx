import React from "react";

const brands = [

    "Nike",
    "Puma",
    "Adidas",
    "Levis",
    "H&M",
    "Zara",
];

const Brands = () => {
    return (
      
        <section className="mx-w-[1400px] mx-auto px-4 py-16">
            <h2 className="text-2xl font-semibold mb-6">
                Top Brands
            </h2>
            <div className=" grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {brands.map((brand) => (
                    <div
                    key={brand}
                    className="bg-amber-50 border rounded-lg p-6 text-center font-bold hover:shadow-lg cursor-pointer hover:bg-[#ff8f9c]">
                        {brand}
                        </div>
                ))}
            </div>
        </section>

    );

};

export default Brands;

