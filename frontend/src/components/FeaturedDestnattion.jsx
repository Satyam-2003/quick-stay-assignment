/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { roomsDummyData } from "../assets/assets";
import HotelCard from "./HotelCard";
import Title from "./Title";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Slider from "react-slick";

// Carousel config (mobile)
const sliderSettings = {
  dots: true,
  infinite: true,
  speed: 600,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 4000,
};

const FeaturedDestination = () => {
  const navigate = useNavigate();

  // 🔹 Filters state
  const [location, setLocation] = useState("All");
  const [maxPrice, setMaxPrice] = useState(500);
  const [minRating, setMinRating] = useState(0);

  // Extract unique locations
  const uniqueLocations = [
    "All",
    ...new Set(roomsDummyData.map((room) => room.hotel.address)),
  ];

  // Filter logic
  const filteredRooms = roomsDummyData
    .filter((room) =>
      location === "All" ? true : room.hotel.address === location
    )
    .filter((room) => room.pricePerNight <= maxPrice)
    .filter(() => 4.5 >= minRating); // demo rating since static data

  return (
    <div className="flex flex-col items-center px-6 md:px-16 lg:px-24 bg-gradient-to-b from-slate-50 to-white py-20">
      {/* Title Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <Title
          title="Featured Destinations"
          subtitle="Discover our handpicked selection of exceptional properties around the world, offering unparalleled luxury and unforgettable experiences."
        />
      </motion.div>

      {/* 🔹 Filter Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex flex-wrap items-center justify-center gap-6 bg-white shadow-sm rounded-lg px-6 py-4 mt-10 w-full md:w-auto"
      >
        {/* Location Filter */}
        <div>
          <label className="text-sm font-medium text-gray-600">Location</label>
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="mt-1 block w-40 rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-400 focus:ring focus:ring-blue-200"
          >
            {uniqueLocations.map((loc, i) => (
              <option key={i} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        {/* Price Filter */}
        <div>
          <label className="text-sm font-medium text-gray-600">
            Max Price: <span className="font-semibold">${maxPrice}</span>
          </label>
          <input
            type="range"
            min="50"
            max="500"
            step="50"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-40 cursor-pointer accent-blue-500"
          />
        </div>

        {/* Rating Filter */}
        <div>
          <label className="text-sm font-medium text-gray-600">
            Min Rating
          </label>
          <select
            value={minRating}
            onChange={(e) => setMinRating(Number(e.target.value))}
            className="mt-1 block w-28 rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-400 focus:ring focus:ring-blue-200"
          >
            <option value={0}>All</option>
            <option value={3}>3.5 ★ & up</option>
            <option value={4}>4 ★ & up</option>
            <option value={4.5}>4.5 ★ & up</option>
          </select>
        </div>
      </motion.div>

      {/* Desktop Grid */}
      <div className="hidden md:flex flex-wrap items-center justify-center gap-8 mt-16">
        {filteredRooms.slice(0, 4).map((room, index) => (
          <motion.div
            key={room._id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            onClick={() => {
              navigate(`/room/${room._id}`);
              window.scrollTo(0, 0);
            }}
            className="cursor-pointer"
          >
            <HotelCard room={room} index={index} />
          </motion.div>
        ))}
      </div>

      {/* Mobile Carousel */}
      <div className="w-full md:hidden mt-12">
        <Slider {...sliderSettings}>
          {filteredRooms.slice(0, 4).map((room, index) => (
            <div
              key={room._id}
              onClick={() => {
                navigate(`/room/${room._id}`);
                window.scrollTo(0, 0);
              }}
              className="cursor-pointer"
            >
              <HotelCard room={room} index={index} />
            </div>
          ))}
        </Slider>
      </div>

      {/* CTA Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => {
          navigate("/rooms");
          window.scrollTo(0, 0);
        }}
        className="my-16 px-12 py-3 text-sm font-medium rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 text-white shadow-md hover:shadow-lg transition-all"
      >
        View All Destinations
      </motion.button>
    </div>
  );
};

export default FeaturedDestination;
