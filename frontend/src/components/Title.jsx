/* eslint-disable no-unused-vars */
import React from "react";
import { motion } from "framer-motion";

const Title = ({ title, subtitle, align = "center", font = "font-playfair" }) => {
  const alignment =
    align === "left"
      ? "items-start text-left"
      : align === "right"
      ? "items-end text-right"
      : "items-center text-center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      className={`flex flex-col justify-center ${alignment}`}
    >
      {/* Title */}
      <h1
        className={`text-3xl md:text-[40px] leading-snug font-bold bg-gradient-to-r from-gray-800 via-gray-700 to-gray-600 bg-clip-text text-transparent ${font}`}
      >
        {title}
      </h1>

      {/* Subtitle */}
      {subtitle && (
        <p className="text-sm md:text-base text-gray-500/90 mt-3 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}

      {/* Decorative underline (optional for soothing touch) */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="h-[2px] w-16 md:w-24 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full mt-4"
      />
    </motion.div>
  );
};

export default Title;
