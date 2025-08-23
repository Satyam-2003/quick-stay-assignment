/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { assets } from "../../assets/assets";
import { UserButton, useUser } from "@clerk/clerk-react";
import { motion } from "framer-motion";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isSignedIn } = useUser();
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Hotels", path: "/rooms" },
    { name: "Experiences", path: "/experience" },
    { name: "About", path: "/about" },
  ];

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm"
    >
      <div className="flex items-center justify-between px-5 md:px-12 lg:px-20 py-3">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src={assets.logo}
            alt="logo"
            className="h-9 transition-all hover:scale-110 hover:rotate-3"
          />
          <span className="font-bold text-lg tracking-wide text-gray-700 hidden sm:block">
            QuickStay
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          {navLinks.map((link, i) => (
            <Link
              key={i}
              to={link.path}
              className={`relative group ${
                location.pathname === link.path ? "text-indigo-600" : ""
              }`}
            >
              {link.name}
              <span className="absolute left-0 bottom-[-4px] h-0.5 w-0 bg-indigo-600 group-hover:w-full transition-all duration-300"></span>
            </Link>
          ))}
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* Dashboard visible only when signed in */}
          {/* {isSignedIn && (
            <Link
              to="/owner"
              className="hidden md:inline-block px-4 py-1.5 rounded-full border border-gray-300 hover:border-indigo-500 hover:text-indigo-600 transition-all duration-300"
            >
              Dashboard
            </Link>
          )} */}

          {/* User Authentication */}
          <UserButton afterSignOutUrl="/" />

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition"
          >
            <img
              src={isMenuOpen ? assets.closeMenu : assets.menuIcon}
              alt="menu"
              className="h-6 w-6"
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div
          initial={{ y: -300 }}
          animate={{ y: 0 }}
          exit={{ y: -300 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="md:hidden flex flex-col gap-6 px-6 py-6 bg-white border-t border-gray-200 shadow-inner"
        >
          {navLinks.map((link, i) => (
            <Link
              key={i}
              to={link.path}
              onClick={() => setIsMenuOpen(false)}
              className={`text-gray-700 font-medium hover:text-indigo-600 transition ${
                location.pathname === link.path ? "text-indigo-600" : ""
              }`}
            >
              {link.name}
            </Link>
          ))}

          {isSignedIn && (
            <Link
              to="/owner"
              onClick={() => setIsMenuOpen(false)}
              className="px-4 py-2 rounded-full border border-gray-300 hover:border-indigo-500 hover:text-indigo-600 transition-all duration-300 text-center"
            >
              Dashboard
            </Link>
          )}
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
