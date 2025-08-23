import React from "react";
import { Link } from "react-router-dom";
import { assets } from "../assets/assets";

const HotelCard = ({ room, index }) => {
  if (!room || !room.hotel) return null; // ✅ Prevents runtime errors

  return (
    <Link
      to={`/rooms/${room._id}`}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} // ✅ Fixed logic
      className="relative group w-[260px] max-w-xs overflow-hidden rounded-2xl 
        bg-white shadow-md hover:shadow-xl transition-all duration-500"
    >
      {/* Room Image with Gradient Overlay */}
      <div className="relative w-full h-48 overflow-hidden rounded-t-2xl">
        <img
          src={room.images?.[0]}
          alt={room.hotel.name}
          loading="lazy"
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

        {/* Bestseller Badge */}
        {index % 2 === 0 && (
          <span className="absolute top-3 left-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
            Best Seller
          </span>
        )}
      </div>

      {/* Hotel Info */}
      <div className="p-5 flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <h3 className="font-playfair text-lg font-semibold text-gray-800 truncate">
            {room.hotel.name}
          </h3>
          <div className="flex items-center gap-1 text-sm text-yellow-500 font-medium">
            <img src={assets.starIconFilled} alt="star-icon" className="h-4" />
            4.5
          </div>
        </div>

        {/* Location */}
        <div className="flex items-center gap-2 text-gray-500 text-sm truncate">
          <img src={assets.locationIcon} alt="location-icon" className="h-4" />
          <span>{room.hotel.address}</span>
        </div>

        {/* Price + Button */}
        <div className="flex items-center justify-between mt-3">
          <p className="text-gray-800 font-medium">
            <span className="text-xl font-bold">₹{room.pricePerNight}</span>
            <span className="text-sm text-gray-500">/night</span>
          </p>
          <button
            className="px-5 py-2 text-sm font-semibold rounded-full 
              bg-gradient-to-r from-indigo-500 to-purple-500 text-white 
              shadow-md hover:shadow-lg hover:from-indigo-600 hover:to-purple-600 
              transition-all duration-300"
          >
            Book Now
          </button>
        </div>
      </div>
    </Link>
  );
};

export default HotelCard;
