import React from "react";

const PromoBanner = () => {
    return(
<section className="max-w-[1400px] mx-auto px-4 py-16">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[url('/banner.jpg')] bg-cover bg-center h-[250px] rounded-xl flex items-center p-8">
        <div>
            <h2 className="text-3xl font-bold">Summer Sale</h2>
            <p className="my-2">Up to 50% Off</p>
            <button className=" bg-black text-white px-4 py-2 rounded cursor-pointer hover:bg-blue-900">
                Shop Now
            </button>
        </div>
        </div>
    </div>
</section>
    );
};
export default PromoBanner