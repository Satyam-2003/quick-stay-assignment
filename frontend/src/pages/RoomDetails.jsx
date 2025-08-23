import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  assets,
  facilityIcons,
  roomCommonData,
  roomsDummyData,
} from "../assets/assets";
import StarRating from "../components/StarRating";

const RoomDetails = () => {
  const { id } = useParams();
  const [room, setRoom] = useState(null);
  const [mainImage, setMainImage] = useState(null);

  useEffect(() => {
    const foundRoom = roomsDummyData.find((room) => room._id === id);
    if (foundRoom) {
      setRoom(foundRoom);
      setMainImage(foundRoom.images[0]);
    }
  }, [id]);

  if (!room)
    return <p className="text-center mt-40">Loading room details...</p>;

  return (
    <div className="py-28 px-4 md:px-16 lg:px-24 xl:px-32">
      {/* Title & Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center gap-3">
        <h1 className="text-3xl md:text-4xl font-playfair">
          {room.hotel.name}
          <span className="ml-2 text-lg font-inter text-gray-600">
            ({room.roomType})
          </span>
        </h1>
        <p className="text-sm font-inter py-1.5 px-3 text-white bg-gradient-to-r from-orange-500 to-red-500 rounded-full animate-pulse">
          20% OFF
        </p>
      </div>

      {/* Ratings */}
      <div className="flex items-center gap-1 mt-3">
        <StarRating rating={room.rating} />
        <p className="ml-2 text-gray-600">{room.reviews}+ reviews</p>
      </div>

      {/* Location */}
      <div className="flex items-center gap-2 text-gray-500 mt-2">
        <img src={assets.locationIcon} alt="location" className="w-4 h-4" />
        <span>{room.hotel.address}</span>
      </div>

      {/* Images */}
      <div className="flex flex-col lg:flex-row mt-6 gap-6">
        <div className="lg:w-1/2 w-full">
          <img
            src={mainImage}
            alt="mainImage"
            className="w-full rounded-2xl shadow-lg object-cover transition-all duration-500 hover:scale-[1.02]"
          />
        </div>
        <div className="grid grid-cols-2 gap-4 lg:w-1/2 w-full">
          {room?.images.map((image, index) => (
            <img
              onClick={() => setMainImage(image)}
              key={index}
              src={image}
              alt="Room preview"
              className={`w-full h-40 object-cover rounded-xl shadow-md cursor-pointer transition-all duration-300 hover:scale-105 ${
                mainImage === image ? "ring-4 ring-orange-500" : ""
              }`}
            />
          ))}
        </div>
      </div>

      {/* Amenities + Price */}
      <div className="flex flex-col md:flex-row md:justify-between mt-10">
        <div>
          <h2 className="text-3xl md:text-4xl font-playfair">
            Experience Luxury Like Never Before
          </h2>
          <div className="flex flex-wrap items-center mt-4 gap-3">
            {room.amenities.map((amen, index) => (
              <div
                key={index}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition"
              >
                <img src={facilityIcons[amen]} alt={amen} className="w-5 h-5" />
                <p className="text-xs">{amen}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-2xl font-semibold text-blue-700 mt-4 md:mt-0">
          ${room.pricePerNight}/night
        </p>
      </div>

      {/* Booking Form */}
      <form className="flex flex-col md:flex-row items-stretch justify-between gap-6 bg-white p-6 rounded-2xl mx-auto mt-16 max-w-6xl shadow-lg border border-gray-200">
        <div className="flex flex-col w-full md:w-1/3">
          <label htmlFor="checkInDate" className="text-gray-600 font-semibold">
            Check-In
          </label>
          <input
            type="date"
            id="checkInDate"
            required
            className="mt-2 rounded-lg border px-4 py-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex flex-col w-full md:w-1/3">
          <label htmlFor="checkOutDate" className="text-gray-600 font-semibold">
            Check-Out
          </label>
          <input
            type="date"
            id="checkOutDate"
            required
            className="mt-2 rounded-lg border px-4 py-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex flex-col w-full md:w-1/3">
          <label htmlFor="guests" className="text-gray-600 font-semibold">
            Guests
          </label>
          <input
            type="number"
            id="guests"
            min="1"
            placeholder="Number of guests"
            required
            className="mt-2 rounded-lg border px-4 py-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="w-full md:w-auto flex items-end">
          <button
            type="submit"
            className="w-full md:w-auto bg-gradient-to-r from-blue-700 to-indigo-600 hover:opacity-90 transition text-white font-semibold rounded-xl px-8 py-3"
          >
            BOOK NOW
          </button>
        </div>
      </form>

      {/* Room Common Data */}
      <div className="mt-24 space-y-6">
        {roomCommonData.map((data, index) => (
          <div key={index} className="flex items-start gap-3">
            <img src={data.icon} alt={data.title} className="w-6 h-6" />
            <div>
              <p className="font-medium">{data.title}</p>
              <p className="text-gray-500 text-sm">{data.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Description */}
      <div className="max-w-3xl border-y border-gray-300 my-16 py-10 text-gray-600 leading-relaxed">
        Guests will be allocated on the ground floor according to availability.
        You get a comfortable two-bedroom apartment with a true city feeling.
        The price quoted is for two guests — please adjust the number of guests
        in the booking form for accurate pricing.
      </div>

      {/* Hosted By */}
      <div className="flex flex-col items-start gap-5">
        <div className="flex items-center gap-4">
          <img
            src={room.hotel.owner.image}
            alt="owner"
            className="h-16 w-16 rounded-full shadow-md object-cover hover:scale-105 transition"
          />
          <div>
            <p className="text-lg md:text-xl font-semibold">
              Hosted by {room.hotel.owner.name}
            </p>
            <div className="flex items-center mt-1">
              <StarRating rating={room.rating} />
              <p className="ml-2 text-gray-500">{room.reviews}+ reviews</p>
            </div>
          </div>
        </div>
        <button className="px-6 py-2.5 rounded-lg text-white bg-gradient-to-r from-blue-800 to-indigo-600 hover:opacity-90 transition">
          Contact Now
        </button>
      </div>
    </div>
  );
};

export default RoomDetails;
