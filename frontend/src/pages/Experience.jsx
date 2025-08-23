import React, { useState } from "react";
import { roomsDummyData } from "../assets/assets";
import Title from "../components/Title";
import { PencilSquareIcon, TrashIcon } from "@heroicons/react/24/outline";

const Experience = () => {
  const [rooms, setRooms] = useState(roomsDummyData);

  // Toggle room availability
  const handleToggle = (index) => {
    const updatedRooms = [...rooms];
    updatedRooms[index].isAvailable = !updatedRooms[index].isAvailable;
    setRooms(updatedRooms);
  };

  return (
    <div className="p-4 md:p-8">
      {/* Page Title */}
      <Title
        align="center"
        font="outfit"
        title="Hotel Experiences"
        subtitle="Discover the rooms and facilities curated to give guests the best experience. Manage listings with ease."
      />

      {/* Room Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
        {rooms.map((room, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden flex flex-col"
          >
            {/* Room Header */}
            <div className="p-4 flex flex-col gap-2 border-b border-gray-100">
              <h2 className="text-lg font-semibold text-gray-800">{room.roomType}</h2>
              <p className="text-sm text-gray-500">
                {room.amenities.join(", ")}
              </p>
            </div>

            {/* Room Body */}
            <div className="flex-1 p-4 flex flex-col justify-between">
              <p className="text-gray-700 text-base mb-3">
                Price per night: <span className="font-semibold">₹{room.pricePerNight}</span>
              </p>

              {/* Availability Toggle */}
              <div className="flex items-center justify-between">
                <span className="text-gray-600 text-sm">Availability</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={room.isAvailable}
                    onChange={() => handleToggle(index)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-green-500 transition-colors duration-300"></div>
                  <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-md transition-transform duration-300 peer-checked:translate-x-5"></div>
                </label>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-between items-center px-4 py-3 bg-gray-50 border-t border-gray-100">
              <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition">
                <PencilSquareIcon className="h-5 w-5" />
                <span className="text-sm">Edit</span>
              </button>
              <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition">
                <TrashIcon className="h-5 w-5" />
                <span className="text-sm">Delete</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
