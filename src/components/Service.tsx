import { title } from "process";
import React from "react";
import {
    FaShippingFast,
    FaMoneyBillWave,
    FaHeadset,
    FaUndo
} from "react-icons/fa";

const services = [
    {
        icon:<FaShippingFast size={35} />,
        title: "Free Shipping",
        desc: "On all order over $100",
    },
     {
        icon:<FaMoneyBillWave size={35} />,
        title: "Secure Payment",
        desc: "100% secure payment",
    },
     {
        icon:<FaHeadset size={35} />,
        title: "Easy Retuen",
        desc: "7 days return policy",
    },
     {
        icon:<FaUndo size={35} />,
        title: "24/7 Support",
        desc: "Dedicated support",
    },
]
     const Service = () => {
        return (
            <section className="max-w-[1400px] mx-auto px-4 py-16">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((item, index) => (
                        <div
                        key={index}
                        className="border border-gray-200 rounded-xl p-6 text-center hover:shadow-lg transition">
                            <div className="text-[#ce828b] flex justify-center mb-4">
                                {item.icon}
                            </div>
                            <h3 className="font-semibold text-lg">
                                {item.title}

                            </h3>
                            <p className="text-gray-500 text-sm mt-2">
                                {item.desc}
                            </p>
                            </div>

                    ))}
                </div>
            </section>
        )
     }
      export default Service;