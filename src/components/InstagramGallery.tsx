import React from "react";
const images =[
    "/1.jpg",
    "/2.jpg",
    "/3.jpg",
    "/4.jpg",
    "/5.jpg",
    "/6.jpg",
    
];

const InstagramGallery = () => {
    return(
        <section className="mx-auto px-4 py-16">
            <h2 className="text-2xl font-semibold mb-6">
                Instagram Gallery
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                  {images.map((img, index) => (
                    <img 
                    key={index}
                    src={img}
                    className="rounded-lg hover:scale-105 transition"
                    alt=""
                    />
                )) }
            </div>
        </section>
    );
} ;
export default InstagramGallery;