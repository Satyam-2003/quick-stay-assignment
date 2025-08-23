import React from "react";
import Hero from "../components/Hero";
import FeaturedDestination from "../components/FeaturedDestnattion";
import ExclusiveOffers from "../components/ExclusiveOffers";
import Testimonials from "../components/Testimonials";
import Newsletter from "../components/NewLetter";


const Home = () => {
  return (
    <>
      <Hero />
      <FeaturedDestination/>
      <ExclusiveOffers/>
      <Testimonials/>
      <Newsletter/>
    </>
  );
};

export default Home;
