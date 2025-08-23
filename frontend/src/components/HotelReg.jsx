import React from "react";
import { assets, cities } from "../assets/assets";

const HotelReg = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm animate-fadeIn">
      {/* Modal Form */}
      <form className="flex bg-white rounded-2xl shadow-2xl overflow-hidden max-w-4xl w-full mx-3 transform transition-all duration-300 scale-100 hover:scale-[1.01]">
        {/* Left Image (hidden on mobile) */}
        <img
          src={assets.regImage}
          alt="Register Hotel"
          className="w-1/2 object-cover hidden md:block"
        />

        {/* Right Form Section */}
        <div className="relative flex flex-col items-center md:w-1/2 p-6 md:p-8">
          {/* Close Button */}
          <button type="button">
            <img
              src={assets.closeIcon}
              alt="Close"
              className="absolute top-4 right-4 h-5 w-5 cursor-pointer transition-transform duration-200 hover:rotate-90 hover:scale-110"
            />
          </button>

          {/* Title */}
          <p className="text-2xl font-semibold mt-6 text-gray-800">
            Register Your Hotel
          </p>
          <p className="text-sm text-gray-500 mb-4">
            Provide details to list your hotel on our platform
          </p>

          {/* Input Fields */}
          <div className="w-full space-y-5">
            {/* Hotel Name */}
            <div className="relative">
              <input
                type="text"
                id="name"
                required
                className="peer border border-gray-300 rounded-lg w-full px-3 pt-5 pb-2 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all"
              />
              <label
                htmlFor="name"
                className="absolute left-3 top-2.5 text-gray-400 text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-500 peer-placeholder-shown:text-base peer-focus:top-2.5 peer-focus:text-sm peer-focus:text-indigo-500"
              >
                Hotel Name
              </label>
            </div>

            {/* Phone */}
            <div className="relative">
              <input
                type="tel"
                id="contact"
                required
                className="peer border border-gray-300 rounded-lg w-full px-3 pt-5 pb-2 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all"
              />
              <label
                htmlFor="contact"
                className="absolute left-3 top-2.5 text-gray-400 text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-500 peer-placeholder-shown:text-base peer-focus:top-2.5 peer-focus:text-sm peer-focus:text-indigo-500"
              >
                Phone
              </label>
            </div>

            {/* Address */}
            <div className="relative">
              <input
                type="text"
                id="address"
                required
                className="peer border border-gray-300 rounded-lg w-full px-3 pt-5 pb-2 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all"
              />
              <label
                htmlFor="address"
                className="absolute left-3 top-2.5 text-gray-400 text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-500 peer-placeholder-shown:text-base peer-focus:top-2.5 peer-focus:text-sm peer-focus:text-indigo-500"
              >
                Address
              </label>
            </div>

            {/* City Dropdown */}
            <div className="relative">
              <select
                id="city"
                required
                className="border border-gray-300 rounded-lg w-full px-3 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all text-gray-700 bg-white"
              >
                <option value="">Select City</option>
                {cities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Register Button */}
          <button
            type="submit"
            className="w-full mt-6 bg-gradient-to-r from-indigo-500 to-indigo-600 text-white py-2.5 rounded-lg shadow-md hover:shadow-lg hover:scale-[1.02] transition-all"
          >
            Register Hotel
          </button>
        </div>
      </form>
    </div>
  );
};

export default HotelReg;
