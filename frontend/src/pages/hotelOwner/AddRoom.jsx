/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import Title from "../../components/Title";
import { assets } from "../../assets/assets";
import { motion } from "framer-motion";

const AddRoom = () => {
  const [images, setImages] = useState({
    1: null,
    2: null,
    3: null,
    4: null,
  });

  const [input, setInput] = useState({
    roomType: "",
    pricePerNight: "",
    amenities: {
      "Free Wifi": false,
      "Free Breakfast": false,
      "Room Service": false,
      "Mountain View": false,
      "Pool Access": false,
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Room Data Submitted:", input, images);
    // TODO: Send data to backend (API integration)
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Title Section */}
      <Title
        align="left"
        font="Outfit"
        title="Add Room"
        subtitle="Provide accurate details about the room, pricing, and amenities to enhance user booking experience."
      />

      {/* Image Upload Section */}
      <div>
        <p className="text-gray-800 font-medium">Upload Room Images</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-3">
          {Object.keys(images).map((key) => (
            <motion.label
              whileHover={{ scale: 1.05 }}
              key={key}
              htmlFor={`roomImages${key}`}
              className="relative cursor-pointer border-2 border-dashed border-gray-300 rounded-xl overflow-hidden bg-gray-50 hover:border-blue-500 transition-all"
            >
              <img
                className="h-28 w-full object-cover opacity-90"
                src={
                  images[key]
                    ? URL.createObjectURL(images[key])
                    : assets.uploadArea
                }
                alt="Room Upload"
              />
              <input
                type="file"
                accept="image/*"
                id={`roomImages${key}`}
                hidden
                onChange={(e) =>
                  setImages({ ...images, [key]: e.target.files[0] })
                }
              />
            </motion.label>
          ))}
        </div>
      </div>

      {/* Room Type & Price */}
      <div className="flex flex-wrap gap-6">
        <div className="flex-1 min-w-[200px]">
          <p className="text-gray-800 font-medium">Room Type</p>
          <select
            value={input.roomType}
            onChange={(e) => setInput({ ...input, roomType: e.target.value })}
            className="border border-gray-300 mt-2 rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select Room Type</option>
            <option value="Single Bed">Single Bed</option>
            <option value="Double Bed">Double Bed</option>
            <option value="Luxury Room">Luxury Room</option>
            <option value="Family Suite">Family Suite</option>
          </select>
        </div>

        <div>
          <p className="text-gray-800 font-medium">
            Price <span className="text-sm text-gray-500">/ night</span>
          </p>
          <input
            type="number"
            placeholder="0"
            className="border border-gray-300 mt-2 rounded-lg p-2 w-28 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={input.pricePerNight}
            onChange={(e) =>
              setInput({ ...input, pricePerNight: e.target.value })
            }
          />
        </div>
      </div>

      {/* Amenities Section */}
      <div>
        <p className="text-gray-800 font-medium">Amenities</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-3 text-gray-700">
          {Object.keys(input.amenities).map((amenity, index) => (
            <label
              key={index}
              className="flex items-center gap-2 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={input.amenities[amenity]}
                onChange={() =>
                  setInput({
                    ...input,
                    amenities: {
                      ...input.amenities,
                      [amenity]: !input.amenities[amenity],
                    },
                  })
                }
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <span>{amenity}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Submit Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg shadow-md transition-all"
      >
        Add Room
      </motion.button>
    </form>
  );
};

export default AddRoom;
