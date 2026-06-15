import React from "react";

const Newsletter = () => {
    return (
        <section className="bg-gray-100 py-16">
            <div className="max-w-[700px] mx-auto text-center px-4">
                <h2 className="text-3xl font-bold">
                    Subcribe Newsletter
                </h2>
                <p className="text-gray-500 mt-2">
                    Get updates about latest products.
                </p>
                <div className="flex flex-col md:flex-row gap-4 mt-6">
                    <input 
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 border p-3 rounded-lg"                    
                    />
                    <button className="bg-[#ff8f9c] text-white px-6 rounded-lg cursor-pointer hover:bg-pink-300">
                        Subsceibe
                    </button>
                </div>
            </div>
        </section>
    );
};
export default Newsletter;