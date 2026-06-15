import React from "react";

const Contact = () => {
    return (
        <section className="max-w-[800px] mx-auto px-4 py-16">
            <h2 className="text-2xl font-semibold mb-6">
                Contact Us
            </h2>
            <form className="space-y-4">
                <input
                type="Name"
                placeholder="Name"
                className="w-full border p-3 rounded-lg"
                />
                <input
                type="email"
                placeholder="Email"
                className="w-full border p-3 rouned-lg"
                />
                <textarea
                rows={5}
                placeholder="Message"
                className="w-full border p-3 rounded-lg"
                
                />
            <button className="bg-[#ff8f9c] text-white px-6 py-3 rounded-lg cursor-pointer hover:bg-black">
                Send Message
            </button>
            </form>
        </section>
    );
};

export default Contact