import React, { useState } from "react";
import { roomsDummyData } from "../../assets/assets";
import Title from "../../components/Title";
import { PencilSquareIcon, TrashIcon } from "@heroicons/react/24/outline"; // Heroicons for actions

const ListRoom = () => {
  const [rooms, setRooms] = useState(roomsDummyData);

  // Toggle room availability
  const handleToggle = (index) => {
    const updatedRooms = [...rooms];
    updatedRooms[index].isAvailable = !updatedRooms[index].isAvailable;
    setRooms(updatedRooms);
  };

  return (
    <div>
      <Title
        align="left"
        font="outfit"
        title="Room Listings"
        subtitle="View, edit, or manage all listed rooms. Keep the information up-to-date to provide the best experience for users."
      />

      <p className="text-gray-500 mt-8">All Rooms</p>

      <div className="w-full max-w-5xl border border-gray-200 rounded-xl overflow-hidden shadow-md">
        <div className="overflow-x-auto max-h-96 scrollbar-thin scrollbar-thumb-gray-300">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 sticky top-0 z-10">
              <tr>
                <th className="py-3 px-4 font-medium text-gray-700">Name</th>
                <th className="py-3 px-4 font-medium text-gray-700 max-sm:hidden">
                  Facility
                </th>
                <th className="py-3 px-4 font-medium text-gray-700 text-center">
                  Price / night
                </th>
                <th className="py-3 px-4 font-medium text-gray-700 text-center">
                  Availability
                </th>
                <th className="py-3 px-4 font-medium text-gray-700 text-center">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {rooms.map((item, index) => (
                <tr
                  key={index}
                  className="hover:bg-gray-50 transition-colors duration-200"
                >
                  <td className="py-3 px-4 text-gray-700 border-t border-gray-200">
                    {item.roomType}
                  </td>
                  <td className="py-3 px-4 text-gray-700 border-t border-gray-200 max-sm:hidden">
                    {item.amenities.join(", ")}
                  </td>
                  <td className="py-3 px-4 text-gray-700 border-t border-gray-200 text-center">
                    ₹{item.pricePerNight}
                  </td>
                  {/* Availability Toggle */}
                  <td className="py-3 px-4 border-t border-gray-200 text-center">
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={item.isAvailable}
                        onChange={() => handleToggle(index)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-green-500 transition-colors duration-300"></div>
                      <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-md transition-transform duration-300 peer-checked:translate-x-5"></div>
                    </label>
                  </td>
                  {/* Edit/Delete Actions */}
                  <td className="py-3 px-4 border-t border-gray-200 text-center">
                    <div className="flex items-center justify-center gap-3">
                      <button className="p-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition">
                        <PencilSquareIcon className="h-5 w-5" />
                      </button>
                      <button className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition">
                        <TrashIcon className="h-5 w-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ListRoom;
