/* eslint-disable no-unused-vars */
import React, { useState, useEffect, useRef } from "react";
import { assets } from "../assets/assets.js";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useClerk, useUser, UserButton } from "@clerk/clerk-react";
import { motion, AnimatePresence } from "framer-motion";

const Booking = () => (
  <svg
    className="w-4 h-4 text-gray-700"
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    fill="none"
    viewBox="0 0 24 24"
  >
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M5 19V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v13H7a2 2 0 0 0-2 2Zm0 0a2 2 0 0 0 2 2h12M9 3v14m7 0v4"
    />
  </svg>
);

const Navbar = () => {
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Hotel", path: "/rooms" },
    { name: "Experience", path: "/experience" },
    { name: "About", path: "/about" },
  ];

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);

  const { openSignIn } = useClerk();
  const { user } = useUser();
  const navigate = useNavigate();
  const location = useLocation();

  const lastScrollY = useRef(0);

  useEffect(() => {
    // Always set nav background if not home
    setIsScrolled(location.pathname !== "/");

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // set glass/blur effect when scrolling
      setIsScrolled(currentScrollY > 10 || location.pathname !== "/");

      // Hide on scroll down, show on scroll up
      if (currentScrollY > lastScrollY.current && currentScrollY > 80) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  return (
    <motion.nav
      initial={{ y: 0 }}
      animate={{ y: showNavbar ? 0 : -100 }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-white/70 backdrop-blur-md shadow-md py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src={assets.logo}
            alt="logo"
            className={`h-9 transition-all ${
              isScrolled ? "opacity-80" : "brightness-200"
            }`}
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6 lg:gap-10 text-sm font-medium">
          {navLinks.map((link, i) => (
            <Link
              key={i}
              to={link.path}
              className={`relative group ${
                isScrolled ? "text-gray-700" : "text-white"
              }`}
            >
              {link.name}
              <span
                className={`absolute left-0 bottom-[-4px] h-0.5 w-0 bg-current group-hover:w-full transition-all duration-300`}
              />
            </Link>
          ))}

          {user && (
            <button
              onClick={() => navigate("/owner")}
              className={`border px-4 py-1 rounded-full transition-all duration-300 ${
                isScrolled
                  ? "border-gray-700 text-gray-700 hover:bg-gray-100"
                  : "border-white text-white hover:bg-white/20"
              }`}
            >
              Dashboard
            </button>
          )}
        </div>

        {/* Desktop Right */}
        <div className="hidden md:flex items-center gap-5">
          <img
            src={assets.searchIcon}
            alt="search"
            className={`h-6 w-6 transition-all ${isScrolled && "invert"}`}
          />
          {user ? (
            <UserButton>
              <UserButton.MenuItems>
                <UserButton.Action
                  label="My Bookings"
                  labelIcon={Booking}
                  onClick={() => navigate("/my-bookings")}
                />
              </UserButton.MenuItems>
            </UserButton>
          ) : (
            <button
              onClick={openSignIn}
              className="px-6 py-2 rounded-full bg-black text-white hover:bg-gray-800 transition-all duration-300"
            >
              Login
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-3 md:hidden">
          {user && (
            <UserButton>
              <UserButton.MenuItems>
                <UserButton.Action
                  label="My Bookings"
                  labelIcon={Booking}
                  onClick={() => navigate("/my-bookings")}
                />
              </UserButton.MenuItems>
            </UserButton>
          )}
          <img
            src={assets.menuIcon}
            alt="menu"
            onClick={() => setIsMenuOpen(true)}
            className={`h-6 w-6 cursor-pointer ${isScrolled ? "invert" : ""}`}
          />
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="fixed top-0 left-0 w-full h-screen bg-white flex flex-col items-center justify-center gap-8 text-lg font-medium z-50"
          >
            <button
              className="absolute top-4 right-4"
              onClick={() => setIsMenuOpen(false)}
            >
              <img src={assets.closeMenu} alt="close" className="h-6" />
            </button>

            {navLinks.map((link, i) => (
              <Link
                key={i}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className="hover:text-indigo-600 transition-colors"
              >
                {link.name}
              </Link>
            ))}

            {user && (
              <button
                onClick={() => {
                  navigate("/owner");
                  setIsMenuOpen(false);
                }}
                className="px-6 py-2 border rounded-full hover:bg-gray-100 transition"
              >
                Dashboard
              </button>
            )}

            {!user && (
              <button
                onClick={() => {
                  openSignIn();
                  setIsMenuOpen(false);
                }}
                className="bg-black text-white px-8 py-2 rounded-full hover:bg-gray-800 transition"
              >
                Login
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
