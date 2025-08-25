/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { assets, cities } from "../assets/assets.js";
import { motion } from "framer-motion";
import { hotels } from "../assets/assets.js";

// Helper function to check availability
function isDateRangeAvailable(bookings, checkIn, checkOut) {
  const checkInDate = new Date(checkIn);
  const checkOutDate = new Date(checkOut);

  return bookings.every((booking) => {
    const bookedCheckIn = new Date(booking.checkIn);
    const bookedCheckOut = new Date(booking.checkOut);

    // ✅ no overlap if (checkOut <= bookedCheckIn OR checkIn >= bookedCheckOut)
    return checkOutDate <= bookedCheckIn || checkInDate >= bookedCheckOut;
  });
}

// Main search function
function searchHotels(hotels, destination, checkIn, checkOut, guests) {
  return hotels.filter((hotel) => {
    const matchesCity = hotel.city
      .toLowerCase()
      .includes(destination.toLowerCase()); // partial match ✅
    const enoughGuests = hotel.maxGuests >= guests;
    const available = isDateRangeAvailable(hotel.bookings, checkIn, checkOut);

    return matchesCity && enoughGuests && available;
  });
}

const Hero = () => {
  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);
  const [results, setResults] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    setHasSearched(true);

    if (!destination || !checkIn || !checkOut) {
      alert("Please fill all fields!");
      return;
    }

    const filtered = searchHotels(
      hotels,
      destination,
      checkIn,
      checkOut,
      guests
    );
    setResults(filtered);
  };

  return (
    <div className="relative h-screen w-full bg-[url('/src/assets/heroImage.png')] bg-no-repeat bg-cover bg-center">
      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70"></div>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-start justify-center h-full px-6 md:px-16 lg:px-24 xl:px-32 text-white">
        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-[#49B9FF]/60 px-4 py-1 rounded-full text-sm tracking-wide backdrop-blur-md"
        >
          The Ultimate Stay Experience
        </motion.p>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-playfair text-3xl md:text-5xl lg:text-6xl font-extrabold leading-tight max-w-2xl mt-4"
        >
          Discover Your Perfect Gateway Destination
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-lg mt-3 text-sm md:text-base text-gray-200"
        >
          Unparalleled luxury and comfort await at the world's most exclusive
          hotels and resorts. Start your journey today.
        </motion.p>

        {/* Search Form */}
        <motion.form
          onSubmit={handleSearch}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="backdrop-blur-xl bg-white/20 rounded-2xl px-6 py-6 mt-10 flex flex-col md:flex-row gap-6 md:items-end shadow-lg w-full max-w-5xl text-white/90"
        >
          {/* Destination */}
          <div className="flex-1">
            <label
              htmlFor="destinationInput"
              className="flex items-center gap-2 text-sm font-medium"
            >
              <img src={assets.calenderIcon} alt="icon" className="h-4" />
              Destination
            </label>
            <input
              list="destinations"
              value={destination}
              id="destinationInput"
              onChange={(e) => setDestination(e.target.value)}
              type="text"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 mt-2 text-sm outline-none focus:ring-2 focus:ring-blue-400 transition"
              placeholder="Type here"
              required
            />
            <datalist id="destinations">
              {cities.map((city, index) => (
                <option value={city} key={index} />
              ))}
            </datalist>
          </div>

          {/* Check In */}
          <div>
            <label
              htmlFor="checkIn"
              className="flex items-center gap-2 text-sm font-medium"
            >
              <img src={assets.calenderIcon} alt="icon" className="h-4" />
              Check In
            </label>
            <input
              id="checkIn"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              type="date"
              className="rounded-lg border border-gray-300 px-3 py-2 mt-2 text-sm outline-none focus:ring-2 focus:ring-blue-400 transition text-white/90"
            />
          </div>

          {/* Check Out */}
          <div>
            <label
              htmlFor="checkOut"
              className="flex items-center gap-2 text-sm font-medium text-white/90"
            >
              <img src={assets.calenderIcon} alt="icon" className="h-4" />
              Check Out
            </label>
            <input
              id="checkOut"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              type="date"
              className="rounded-lg border border-gray-300 px-3 py-2 mt-2 text-sm outline-none focus:ring-2 focus:ring-blue-400 transition"
            />
          </div>

          {/* Guests */}
          <div>
            <label
              htmlFor="guests"
              className="block text-sm font-medium text-white/90"
            >
              Guests
            </label>
            <input
              min={1}
              max={10}
              id="guests"
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              type="number"
              className="w-20 rounded-lg border border-gray-300 px-3 py-2 mt-2 text-sm outline-none focus:ring-2 focus:ring-blue-400 transition"
              placeholder="0"
            />
          </div>

          {/* Search Button */}
          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 transition-all duration-300 shadow-lg hover:shadow-xl md:mt-0 mt-3"
          >
            <img src={assets.searchIcon} alt="search" className="h-5" />
            <span>Search</span>
          </button>
        </motion.form>

        {/* Results Section */}
        {hasSearched &&
          (results.length > 0 ? (
            <div className="mt-12 w-full max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {results.map((hotel) => (
                <div
                  key={hotel.id}
                  className="rounded-2xl overflow-hidden shadow-xl bg-white/10 backdrop-blur-lg border border-gray-200/20 flex flex-col"
                >
                  {/* Hotel Image */}
                  <img
                    src={hotel.image}
                    alt={hotel.name}
                    className="w-full h-48 object-cover"
                  />

                  {/* Hotel Info */}
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="text-xl font-bold text-white">
                      {hotel.name}
                    </h3>
                    <p className="text-gray-300 text-sm">{hotel.city}</p>
                    <p className="text-gray-200 mt-2 flex-1">
                      {hotel.description}
                    </p>

                    <div className="mt-4 flex justify-between items-center">
                      <span className="text-lg font-semibold text-blue-400">
                        ₹{hotel.pricePerNight}{" "}
                        <span className="text-sm">/ night</span>
                      </span>
                      <span className="text-sm text-gray-300">
                        Max {hotel.maxGuests} guests
                      </span>
                    </div>

                    {/* Book Now Button */}
                    <button
                      className="mt-5 w-full py-2 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium shadow-md hover:shadow-lg transition-all duration-300"
                      onClick={() => alert(`Booking ${hotel.name}...`)}
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-8 text-gray-300 text-center">
              No hotels found. Try different dates or destination.
            </p>
          ))}
      </div>
    </div>
  );
};

export default Hero;
