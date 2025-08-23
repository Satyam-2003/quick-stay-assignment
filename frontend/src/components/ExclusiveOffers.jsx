/* eslint-disable no-unused-vars */
import React from "react";
import Title from "./Title";
import { assets, exclusiveOffers } from "../assets/assets.js";
import { motion } from "framer-motion";

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" },
  }),
};

const ExclusiveOffers = () => {
  return (
    <div className="flex flex-col items-center px-6 md:px-16 lg:px-24 xl:px-32 pt-20 pb-28 bg-slate-50">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row items-center justify-between w-full gap-6">
        <Title
          align="left"
          title="Exclusive Offers"
          subtitle="Take advantage of our limited-time offers and special packages to enhance your stay and create unforgettable memories."
        />

        <button className="group flex items-center gap-2 font-medium cursor-pointer px-5 py-2 rounded-full border border-gray-300 bg-white shadow-sm hover:shadow-md transition-all">
          View All Offers
          <img
            src={assets.arrowIcon}
            alt="arrowicon"
            className="group-hover:translate-x-1 transition-all"
          />
        </button>
      </div>

      {/* Offers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 my-16 w-full">
        {exclusiveOffers.map((item, index) => (
          <motion.div
            key={item._id}
            custom={index}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={cardVariants}
            className="relative group rounded-2xl overflow-hidden shadow-lg cursor-pointer"
          >
            {/* Background with Overlay */}
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
              style={{ backgroundImage: `url(${item.image})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />

            {/* Content */}
            <div className="relative z-10 p-6 flex flex-col justify-between h-full text-white">
              <p className="px-3 py-1 absolute top-4 left-4 text-xs bg-white text-gray-800 font-medium rounded-full shadow">
                {item.priceOff}% OFF
              </p>

              <div className="mt-20">
                <h3 className="text-2xl font-semibold font-playfair">
                  {item.title}
                </h3>
                <p className="text-sm text-white/80 mt-3">{item.description}</p>
                <p className="text-xs text-white/70 mt-2">
                  Expires: {item.expiryDate}
                </p>
              </div>

              <button className="flex items-center gap-2 font-medium mt-6 text-sm group-hover:text-cyan-300 transition-all">
                View Offer
                <img
                  src={assets.arrowIcon}
                  className="invert group-hover:translate-x-1 transition-all"
                  alt="arrowicon"
                />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ExclusiveOffers;
