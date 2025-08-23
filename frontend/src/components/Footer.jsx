import React, { useState, useEffect } from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [showScroll, setShowScroll] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.includes("@")) {
      alert("Please enter a valid email.");
      return;
    }
    setSubmitted(true);
    setEmail("");
  };

  // Show "Back to Top" button after scrolling down 300px
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScroll(true);
      } else {
        setShowScroll(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to top
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-gradient-to-b from-[#f9fbfd] to-[#eef2f6] text-gray-600 pt-12 px-6 md:px-16 lg:px-24 xl:px-32">
      {/* Top Section */}
      <div className="flex flex-wrap justify-between gap-12 md:gap-8">
        {/* Logo & About */}
        <div className="max-w-80">
          <img
            src={assets.logo}
            alt="QuickStay logo"
            className="invert mb-4 h-9"
          />
          <p className="text-sm leading-relaxed">
            Discover the world's most extraordinary places to stay, from
            boutique hotels to luxury villas and private islands.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-4 mt-5">
            {[
              { icon: assets.instagramIcon, label: "Instagram" },
              { icon: assets.facebookIcon, label: "Facebook" },
              { icon: assets.twitterIcon, label: "Twitter" },
              { icon: assets.linkendinIcon, label: "LinkedIn" },
            ].map((social, index) => (
              <a
                key={index}
                href="#"
                aria-label={social.label}
                className="p-2 rounded-full bg-white shadow hover:scale-110 hover:shadow-md transition-all"
              >
                <img src={social.icon} alt={social.label} className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        {/* Company */}
        <div>
          <p className="font-playfair text-lg text-gray-800">Quick Stay</p>
          <ul className="mt-3 flex flex-col gap-2 text-sm">
            <li>
              <a href="#" className="hover:text-black">
                About
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-black">
                Careers
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-black">
                Press
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-black">
                Blog
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-black">
                Partners
              </a>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <p className="font-playfair text-lg text-gray-800">Support</p>
          <ul className="mt-3 flex flex-col gap-2 text-sm">
            <li>
              <a href="#" className="hover:text-black">
                Help Center
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-black">
                Safety Information
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-black">
                Cancellation Options
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-black">
                Contact Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-black">
                Accessibility
              </a>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="max-w-80">
          <p className="font-playfair text-lg text-gray-800">Stay Updated</p>
          <p className="mt-3 text-sm leading-relaxed">
            Subscribe to our newsletter for inspiration and special offers.
          </p>

          <form onSubmit={handleSubscribe} className="flex items-center mt-5">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              aria-label="Email for newsletter"
              placeholder="Your email"
              className="bg-white rounded-l-md border border-gray-300 h-10 px-3 outline-none text-sm flex-1 focus:ring-1 focus:ring-gray-400"
            />
            <button
              type="submit"
              className={`flex items-center justify-center h-10 w-10 rounded-r-md transition-all ${
                submitted ? "bg-green-600" : "bg-black hover:bg-gray-800"
              }`}
            >
              <img
                src={assets.arrowIcon}
                alt="arrow icon"
                className="invert w-4 h-4"
              />
            </button>
          </form>
          {submitted && (
            <p className="mt-2 text-xs text-green-600">✅ You’re subscribed!</p>
          )}
        </div>
      </div>

      {/* Divider */}
      <hr className="border-gray-300 mt-10" />

      {/* Bottom Section */}
      <div className="flex flex-col md:flex-row gap-3 items-center justify-between py-6 text-sm">
        <p>© {new Date().getFullYear()} QuickStay. All rights reserved.</p>
        <ul className="flex items-center gap-5">
          <li>
            <a href="#" className="hover:text-black">
              Privacy
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-black">
              Terms
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-black">
              Sitemap
            </a>
          </li>
        </ul>
      </div>

      {/* Floating Back-to-Top Button */}
      {showScroll && (
        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 p-3 rounded-full bg-black text-white shadow-lg hover:bg-gray-800 active:scale-95 transition-all"
        >
          ↑
        </button>
      )}
    </footer>
  );
};

export default Footer;
