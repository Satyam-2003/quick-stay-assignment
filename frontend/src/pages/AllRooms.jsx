/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { assets, facilityIcons, roomsDummyData } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import StarRating from "../components/StarRating";
import { motion, AnimatePresence } from "framer-motion";

// ✅ Reusable Checkbox
const CheckBox = ({ label, selected, onClick }) => (
  <label className="flex gap-3 items-center cursor-pointer mt-2 text-sm hover:text-indigo-600 transition-colors">
    <input
      type="checkbox"
      checked={selected}
      onChange={(e) => onClick(e.target.checked, label)}
      className="accent-indigo-600 cursor-pointer"
    />
    <span className="font-light select-none">{label}</span>
  </label>
);

// ✅ Reusable Radio
const RadioButton = ({ label, selected, onClick }) => (
  <label className="flex gap-3 items-center cursor-pointer mt-2 text-sm hover:text-indigo-600 transition-colors">
    <input
      type="radio"
      name="sortOption"
      checked={selected}
      onChange={() => onClick(label)}
      className="accent-indigo-600 cursor-pointer"
    />
    <span className="font-light select-none">{label}</span>
  </label>
);

const AllRooms = () => {
  const navigate = useNavigate();
  const [openFilters, setOpenFilters] = useState(false);

  // ✅ Filter State
  const [selectedRoomTypes, setSelectedRoomTypes] = useState([]);
  const [selectedPriceRanges, setSelectedPriceRanges] = useState([]);
  const [selectedSort, setSelectedSort] = useState("");

  const roomType = ["Single Bed", "Double Bed", "Luxury Room", "Family Suite"];
  const priceRange = [
    "0 to 500",
    "500 to 1000",
    "1000 to 2000",
    "2000 to 3000",
  ];
  const sortOptions = [
    "Price Low to High",
    "Price High to Low",
    "Newest First",
  ];

  // ✅ Filter Logic (basic example)
  const filteredRooms = roomsDummyData
    .filter((room) =>
      selectedRoomTypes.length > 0
        ? selectedRoomTypes.includes(room.type)
        : true
    )
    .filter((room) => {
      if (selectedPriceRanges.length === 0) return true;
      return selectedPriceRanges.some((range) => {
        const [min, max] = range.split(" to ").map(Number);
        return room.pricePerNight >= min && room.pricePerNight <= max;
      });
    })
    .sort((a, b) => {
      if (selectedSort === "Price Low to High")
        return a.pricePerNight - b.pricePerNight;
      if (selectedSort === "Price High to Low")
        return b.pricePerNight - a.pricePerNight;
      if (selectedSort === "Newest First")
        return new Date(b.createdAt) - new Date(a.createdAt);
      return 0;
    });

  return (
    <div className="flex flex-col-reverse lg:flex-row items-start justify-between pt-28 md:pt-35 px-4 md:px-16 lg:px-24 xl:px-32">
      {/* ✅ Room Cards */}
      <div className="flex flex-col items-start w-full lg:w-3/4">
        <h1 className="font-playfair text-4xl md:text-[40px]">Hotel Rooms</h1>
        <p className="text-sm md:text-base mt-2 text-gray-500/90 max-w-174">
          Take advantage of our limited-time offers and special packages to
          enhance your stay and create unforgettable memories.
        </p>

        <AnimatePresence>
          {filteredRooms.map((room) => (
            <motion.div
              key={room._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col md:flex-row items-start py-10 gap-6 border-b border-gray-300 last:pb-32 last:border-0"
            >
              {/* Room Image */}
              <img
                onClick={() => {
                  navigate(`/room/${room._id}`);
                  scrollTo(0, 0);
                }}
                src={room.images[0]}
                alt={room.hotel.name}
                title="View Room Details"
                className="max-h-64 md:w-1/2 rounded-xl shadow-lg object-cover cursor-pointer hover:scale-[1.02] transition-transform"
              />

              {/* Room Details */}
              <div className="md:w-1/2 flex flex-col gap-2">
                <p className="text-gray-500">{room.hotel.city}</p>
                <p
                  onClick={() => {
                    navigate(`/room/${room._id}`);
                    scrollTo(0, 0);
                  }}
                  className="text-gray-800 text-3xl font-playfair cursor-pointer hover:text-indigo-600 transition-colors"
                >
                  {room.hotel.name}
                </p>
                <div className="flex items-center">
                  <StarRating rating={room.rating || 4} />
                  <p className="ml-2 text-sm text-gray-600">
                    {room.reviewsCount || "200+"} reviews
                  </p>
                </div>
                <div className="flex items-center gap-2 text-gray-500 mt-2 text-sm">
                  <img
                    src={assets.locationIcon}
                    alt="location"
                    className="h-4 w-4"
                  />
                  <span>{room.hotel.address}</span>
                </div>
                <div className="flex flex-wrap items-center mt-3 mb-6 gap-4">
                  {room.amenities.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg bg-indigo-50 hover:bg-indigo-100 transition-colors"
                    >
                      <img
                        src={facilityIcons[item]}
                        alt={item}
                        className="h-5 w-5"
                      />
                      <p className="text-sm">{item}</p>
                    </div>
                  ))}
                </div>
                <p className="font-medium text-lg text-indigo-700">
                  ${room.pricePerNight}/night
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* ✅ Filter Sidebar */}
      <div className="bg-white w-80 border border-gray-300 text-gray-600 max-lg:mb-8 min-lg:mt-16 rounded-xl shadow-sm">
        <div
          className={`flex items-start justify-between px-5 py-2.5 border-b border-gray-300`}
        >
          <p className="text-base font-medium text-gray-800">Filters</p>
          <div className="text-sm cursor-pointer flex gap-4">
            <span
              className="lg:hidden"
              onClick={() => setOpenFilters(!openFilters)}
            >
              {openFilters ? "HIDE" : "SHOW"}
            </span>
            <span
              className="hidden lg:block hover:text-red-500 transition-colors cursor-pointer"
              onClick={() => {
                setSelectedRoomTypes([]);
                setSelectedPriceRanges([]);
                setSelectedSort("");
              }}
            >
              Clear
            </span>
          </div>
        </div>

        <div
          className={`${
            openFilters ? "h-auto" : "h-0 lg:h-auto"
          } overflow-hidden transition-all duration-700`}
        >
          <div className="px-5 pt-5">
            <p className="font-medium text-gray-800 pb-2">Popular Filters</p>
            {roomType.map((room, index) => (
              <CheckBox
                key={index}
                label={room}
                selected={selectedRoomTypes.includes(room)}
                onClick={(checked, label) =>
                  setSelectedRoomTypes((prev) =>
                    checked
                      ? [...prev, label]
                      : prev.filter((item) => item !== label)
                  )
                }
              />
            ))}
          </div>

          <div className="px-5 pt-5">
            <p className="font-medium text-gray-800 pb-2">Price Range</p>
            {priceRange.map((range, index) => (
              <CheckBox
                key={index}
                label={range}
                selected={selectedPriceRanges.includes(range)}
                onClick={(checked, label) =>
                  setSelectedPriceRanges((prev) =>
                    checked
                      ? [...prev, label]
                      : prev.filter((item) => item !== label)
                  )
                }
              />
            ))}
          </div>

          <div className="px-5 pt-7 pb-6">
            <p className="font-medium text-gray-800 pb-2">Sort By</p>
            {sortOptions.map((option, index) => (
              <RadioButton
                key={index}
                label={option}
                selected={selectedSort === option}
                onClick={setSelectedSort}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllRooms;
