import React, { useState } from "react";
import Title from "./Title";
import { assets } from "../assets/assets";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes("@")) {
      alert("Please enter a valid email.");
      return;
    }
    setSubmitted(true);
    setEmail("");
  };

  return (
    <div className="relative flex flex-col items-center max-w-5xl lg:w-full rounded-2xl px-6 py-14 md:py-20 mx-4 lg:mx-auto my-28 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white shadow-xl overflow-hidden">
      
      {/* subtle background decoration */}
      <div className="absolute inset-0 opacity-10 bg-[url('/patterns/pattern.svg')] bg-repeat"></div>

      <Title
        title="Stay Inspired"
        subtitle="Join our newsletter and be the first to discover new destinations, exclusive offers, and travel inspiration."
      />

      <form
        onSubmit={handleSubmit}
        className="flex flex-col md:flex-row items-center justify-center gap-4 mt-8 w-full max-w-xl z-10"
      >
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          aria-label="Email address"
          placeholder="Enter your email"
          className="bg-white/10 placeholder-white/50 px-5 py-3 border border-white/20 rounded-lg outline-none w-full md:flex-1 focus:border-white/40 focus:ring-1 focus:ring-white transition"
        />
        <button
          type="submit"
          className={`flex items-center justify-center gap-2 group px-6 md:px-8 py-3 rounded-lg font-medium transition-all active:scale-95 ${
            submitted
              ? "bg-green-600 hover:bg-green-700"
              : "bg-indigo-600 hover:bg-indigo-700"
          }`}
        >
          {submitted ? "Subscribed" : "Subscribe"}
          <img
            src={assets.arrowIcon}
            alt="arrow icon"
            className={`invert transition-transform ${
              submitted
                ? "rotate-45"
                : "group-hover:translate-x-1"
            }`}
          />
        </button>
      </form>

      <p className="text-gray-400 mt-6 text-xs text-center z-10">
        By subscribing, you agree to our{" "}
        <span className="underline cursor-pointer hover:text-white">
          Privacy Policy
        </span>{" "}
        and consent to receive updates.
      </p>
    </div>
  );
};

export default Newsletter;
