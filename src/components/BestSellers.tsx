import React from "react";
import ProductCard from "./ProductCard";

const BestSellers =() => {
    return (
        <section className="max-w-[1400px] mx-auto px-4 py-16">
            <h2 className="text-2xl font-semibold mb-6">
                Best Sellers
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <ProductCard
                img="/watch3.jpg"
                title="watch"
                desc="premium Watch"
                rating={5}
                price="120"
            />

            </div>
        </section>
    );
};
export default BestSellers;