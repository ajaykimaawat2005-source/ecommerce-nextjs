"use client";

import React, { useEffect, useState } from "react";

const DealOfTheDay =() => {
    const targetDate = new Date();
   targetDate.setDate (targetDate.getDate()+2);
   
   const calculateTimeLeft = () => {
    const difference = targetDate.getTime() -new Date().getTime();

    if (difference <= 0){
        return {
            days :"00",
            hours: "00",
            minutes: "00",
            Seconds : "00",
        };
    }
    return {
        days: String(Math.floor(difference/(1000*60*60*24))).padStart(
            2,
            "0"
        ),
        hours:String(
            Math.floor((difference/(1000*60*60))% 24)
        ).padStart (2,"0"),
        minutes:String(
            Math.floor((difference / (1000 * 60  )) % 60)
        ).padStart(2,"0"),
        seconds: String(Math.floor((difference / 1000) % 60)).padStart(2, "0"),
    };
        
    };
       const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

       useEffect(() => {
        const timer = setInterval (() => {
            setTimeLeft(calculateTimeLeft());

        }, 1000);

        return () => clearInterval(timer);
      
       }, []);

       return (
    <section className="max-w-[1400px] mx-auto px-4 py-16">
        <h2 className="text-2xl font-semibold mb-6">
            Deal of The day
        </h2>
        <div className="border border-gray-200 rounded-2xl p-6 grid md:grid-cols-2 gap-8 items-center">
            <div className="flex justify-center">
                <img
                src="/watch1.jpg"
                alt="watch"
                className="w-full max-w-[350px] object-cover"
                />
            </div>
            <div>
                <p className=" text-[#ff8f9c] font-medium uppercase">
                    Limited Offer
                </p>
                <h3 className="text-3xl font-bold mt-2">
                    Smart Watch Series X
                </h3>
                <p className="text-gray-500 mt-3">
                    Premium smartwatch with health tracking,
                    notification and long battery life.
                </p>
                <div className="flex gap-4 mt-4 items-center">
                    <span className="text-3xl font-bold text-black">$99</span>
                    <del className="text-gray-100 p-4 rounded-lg text-center w-20">
                        $149
                    </del>
                </div>
                <div className="flex gap-3 mt-6 flex-wrap">
                    <div className="bg-gray-100 p-4 rounded-lg text-center w-20">
                        <p className="text-2xl font-bold">{timeLeft.days}</p>
                        <span className="text-sm text-gray-500">
                            Days
                        </span>
                    </div>
                     <div className="bg-gray-100 p-4 rounded-lg text-center w-20">
                        <p className="text-2xl font-bold">{timeLeft.hours}</p>
                        <span className="text-sm text-gray-500">
                            Hours
                        </span>
                    </div>
                     <div className="bg-gray-100 p-4 rounded-lg text-center w-20">
                        <p className="text-2xl font-bold">{timeLeft.minutes}</p>
                        <span className="text-sm text-gray-500">
                            Minutes
                        </span>
                    </div>
                     <div className="bg-gray-100 p-4 rounded-lg text-center w-20">
                        <p className="text-2xl font-bold">{timeLeft.seconds}</p>
                        <span className="text-sm text-gray-500">
                            Seconds
                        </span>
                    </div>
                </div>
                <button className="mt-6 bg-[#ff8f9c] text-white px-6 py-3 rounded-lg hover:bg-black transition">
                    Shop Now
                </button>
            </div>
        </div>
    </section>
       )
   } 
    



export default DealOfTheDay;