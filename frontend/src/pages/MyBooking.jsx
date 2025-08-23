/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import Title from "../components/Title.jsx";
import { assets, userBookingsDummyData } from "../assets/assets.js";
import { motion } from "framer-motion";

const MyBooking = () => {
  const [bookings, setBookings] = useState(userBookingsDummyData);

  // 🔹 Helper function to determine booking status
  const getBookingStatus = (checkInDate, checkOutDate) => {
    const today = new Date();
    const checkIn = new Date(checkInDate);
    const checkOut = new Date(checkOutDate);

    if (today < checkIn) return "Upcoming";
    if (today >= checkIn && today <= checkOut) return "Ongoing";
    return "Completed";
  };

  return (
    <div className="py-28 md:pb-35 md:pt-32 px-4 md:px-16 lg:px-24 xl:px-32 bg-gradient-to-b from-slate-50 to-white">
      {/* Title */}
      <Title
        title="My Bookings"
        subtitle="Easily manage your past, current, and upcoming hotel reservations with a modern, interactive dashboard."
      />

      <div className="max-w-6xl mt-10 w-full text-gray-800 space-y-8">
        {bookings.map((item, index) => {
          const bookingStatus = getBookingStatus(
            item.checkInDate,
            item.checkOutDate
          );

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all p-6 flex flex-col md:flex-row gap-6 border border-gray-100"
            >
              {/* Hotel Info */}
              <div className="flex flex-col md:flex-row md:w-1/2 gap-4">
                <img
                  src={item.room.images[0]}
                  alt="hotel"
                  className="w-full md:w-44 h-32 object-cover rounded-xl shadow-sm"
                />
                <div className="flex flex-col justify-between">
                  <h3 className="font-platfair text-xl text-gray-800">
                    {item.hotel.name}{" "}
                    <span className="text-sm text-gray-500">
                      ({item.room.roomType})
                    </span>
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <img src={assets.locationIcon} alt="location" />
                    <span>{item.hotel.address}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <img src={assets.guestsIcon} alt="guests" />
                    <span>Guests: {item.guests}</span>
                  </div>
                  <p className="text-base font-medium text-gray-700">
                    Total: ${item.totalPrice}
                  </p>
                </div>
              </div>

              {/* Dates */}
              <div className="flex md:w-1/3 justify-between md:justify-center gap-10 md:gap-16 text-sm">
                <div>
                  <p className="font-medium">Check-In</p>
                  <p className="text-gray-500">
                    {new Date(item.checkInDate).toDateString()}
                  </p>
                </div>
                <div>
                  <p className="font-medium">Check-Out</p>
                  <p className="text-gray-500">
                    {new Date(item.checkOutDate).toDateString()}
                  </p>
                </div>
              </div>

              {/* Payment + Status */}
              <div className="flex flex-col md:w-1/6 justify-between">
                {/* Booking Status */}
                <span
                  className={`px-3 py-1 text-xs font-semibold rounded-full self-start mb-2 ${
                    bookingStatus === "Upcoming"
                      ? "bg-blue-100 text-blue-600"
                      : bookingStatus === "Ongoing"
                      ? "bg-green-100 text-green-600"
                      : "bg-gray-200 text-gray-600"
                  }`}
                >
                  {bookingStatus}
                </span>

                {/* Payment Info */}
                <div className="flex items-center gap-2">
                  <div
                    className={`h-3 w-3 rounded-full ${
                      item.isPaid ? "bg-green-500" : "bg-red-500"
                    }`}
                  ></div>
                  <p
                    className={`text-sm ${
                      item.isPaid ? "text-green-600" : "text-red-500"
                    }`}
                  >
                    {item.isPaid ? "Paid" : "Unpaid"}
                  </p>
                </div>

                {/* Pay Now Button */}
                {!item.isPaid && (
                  <button className="mt-3 px-5 py-2 text-xs font-medium rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 text-white shadow-md hover:shadow-lg transition-all cursor-pointer">
                    Pay Now
                  </button>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default MyBooking;
