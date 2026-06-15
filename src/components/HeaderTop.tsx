import React from "react";
import { BsFacebook, BsTwitter, BsInstagram, BsLinkedin } from "react-icons/bs";

const HeaderTop = () => {
  return (
    <div className="mt-4 border-t border-b border-gray-200">
      <div className="container mx-auto px-4 py-3">

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">

          {/* Social Icons */}
          <div className="flex gap-2">
            <div className="header_top_icon_wraper">
              <BsFacebook />
            </div>
            <div className="header_top_icon_wraper">
              <BsTwitter />
            </div>
            <div className="header_top_icon_wraper">
              <BsInstagram />
            </div>
            <div className="header_top_icon_wraper">
              <BsLinkedin />
            </div>
          </div>

          {/* Shipping Text */}
          <div className="text-gray-500 text-[12px] text-center">
            <b>FREE SHIPPING</b> THIS WEEK ORDER OVER - $555
          </div>

          {/* Select Options */}
          <div className="flex ">
            <select
              className="text-gray-500 text-[12px] w-[70px]"
              name="currency"
            >
              <option value="USD $">USD $</option>
              <option value="EUR €">EUR €</option>
              <option value="INR ₹">INR ₹</option>
            </select>

            <select
              className="text-gray-500 text-[12px] w-[70px]"
              name="language"
            >
              <option value="en">English</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
            </select>
          </div>

        </div>

      </div>
    </div>
  );
};

export default HeaderTop;