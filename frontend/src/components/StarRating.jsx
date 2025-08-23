import React from "react";
import { assets } from "../assets/assets";

const StarRating = ({ rating = 0, max = 5, size = 18 }) => {
  // Round rating to nearest 0.5 for half-star support
  const normalizedRating = Math.round(rating * 2) / 2;

  return (
    <div
      className="flex flex-row items-center gap-0.5"
      aria-label={`Rating: ${normalizedRating} out of ${max}`}
    >
      {Array.from({ length: max }, (_, index) => {
        const starValue = index + 1;

        let icon = assets.starIconOutlined; // default empty
        if (normalizedRating >= starValue) {
          icon = assets.starIconFilled; // full star
        } else if (normalizedRating + 0.5 === starValue) {
          icon = assets.starIconHalf; // half star (add in assets)
        }

        return (
          <img
            key={index}
            src={icon}
            alt="star"
            className="transition-transform duration-200 hover:scale-110"
            style={{ width: size, height: size }}
          />
        );
      })}
    </div>
  );
};

export default StarRating;
