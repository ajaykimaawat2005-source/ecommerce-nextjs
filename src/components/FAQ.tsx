import React from "react";

const FAQ = ()=> {
    return(
        <section className="max-w-[900px] mx-auto px-4 py-16">
            <h2 className="text-2xl font-semibold mb-6">
                Frequently Asked Questions
            </h2>
            <div className="space-y-4">
                <div className="space-y-4">
                    <div className="border p-4 rounded-lg">
                        <h3 className="font-semibold">
                            How can I place an order?
                        </h3>
                    </div>
                    <div className="border p-4 rounded-lg">
                        <h3 className="font-semibold">
                            What is your return policy?
                        </h3>
                    </div>
                    <div className="border p-4 rounded-lg">
                        <h3 className="font-semibold">
                            How can I track my order?
                        </h3>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default FAQ;