import React from "react";

const Blog = () => {
    return (
        <section className="max-w-[1400px] mx-auto px-4 py-16">
            <h2 className="text-2xl font-semibold mb-6">
                Latest blogs
            </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="border rounded-xl overflow-hidden">
                <img src="blog1.jpg" alt="" />
                <div className="p-4">
                    <h3 className="font-bold">
                        Fashion Trends 2026
                    </h3>
                    <p className="text-gray-500 mt-2">
                        Latest fashion tips and trends.
                    </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default Blog;