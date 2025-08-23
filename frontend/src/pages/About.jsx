import React from "react";
import Title from "../components/Title";

const About = () => {
  return (
    <div className="px-6 md:px-20 py-12 max-w-6xl mx-auto">
      {/* Page Title */}
      <Title
        align="center"
        font="outfit"
        title="About Us"
        subtitle="Learn more about our platform, our vision, and how we make your stays better."
      />

      {/* Introduction Section */}
      <section className="mt-10 text-gray-600 leading-relaxed space-y-6 text-center">
        <p>
          Welcome to{" "}
          <span className="font-semibold text-blue-600">StayEase</span>, your
          trusted platform for finding, booking, and managing hotel stays with
          ease. We connect travelers with the best accommodations while
          empowering hotel owners to manage their properties seamlessly.
        </p>
        <p>
          Our goal is simple — to make your travel experience smooth,
          transparent, and enjoyable from the moment you start searching until
          you check out.
        </p>
      </section>

      {/* Mission, Vision, Values */}
      <section className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        <div className="p-6 border rounded-xl shadow-sm hover:shadow-md transition-all">
          <h3 className="text-lg font-semibold text-gray-800">
            🌍 Our Mission
          </h3>
          <p className="text-gray-600 mt-3">
            To simplify hotel booking for travelers and provide hotel owners
            with powerful tools to manage their properties effortlessly.
          </p>
        </div>
        <div className="p-6 border rounded-xl shadow-sm hover:shadow-md transition-all">
          <h3 className="text-lg font-semibold text-gray-800">🚀 Our Vision</h3>
          <p className="text-gray-600 mt-3">
            To become the most user-friendly hotel booking platform, delivering
            exceptional travel experiences worldwide.
          </p>
        </div>
        <div className="p-6 border rounded-xl shadow-sm hover:shadow-md transition-all">
          <h3 className="text-lg font-semibold text-gray-800">💙 Our Values</h3>
          <p className="text-gray-600 mt-3">
            Transparency, Trust, and Technology — these are the pillars that
            guide us in building meaningful travel experiences.
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section className="mt-16">
        <h2 className="text-2xl font-bold text-gray-800 text-center">
          How StayEase Works
        </h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          <div className="p-6 bg-blue-50 rounded-xl">
            <h4 className="font-semibold text-blue-600">1. Search</h4>
            <p className="text-gray-600 mt-2">
              Find hotels and rooms that match your needs with smart filters.
            </p>
          </div>
          <div className="p-6 bg-blue-50 rounded-xl">
            <h4 className="font-semibold text-blue-600">2. Book</h4>
            <p className="text-gray-600 mt-2">
              Instantly book your stay with secure and easy payment options.
            </p>
          </div>
          <div className="p-6 bg-blue-50 rounded-xl">
            <h4 className="font-semibold text-blue-600">3. Enjoy</h4>
            <p className="text-gray-600 mt-2">
              Relax and enjoy your stay while we take care of everything else.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="mt-20 text-center">
        <h2 className="text-2xl font-bold text-gray-800">Get In Touch</h2>
        <p className="text-gray-600 mt-3">
          Have questions, suggestions, or need help? We’re here for you. Contact
          our support team anytime.
        </p>
        <a
          href="mailto:support@stayease.com"
          className="inline-block mt-5 px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition-all"
        >
          Contact Us
        </a>
      </section>
    </div>
  );
};

export default About;
