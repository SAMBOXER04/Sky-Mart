import React from "react";
import Hero from "../components/Hero";
import ProductShowCase from "../components/ProductShowCase";
import FeatureCard from "../components/FeatureCard";

const Home = () => {
  return (
    <main className="min-h-screen w-full bg-black">

      {/* Hero Section */}
      <section className="w-full px-4 sm:px-6 lg:px-10 py-6">
        <Hero />
      </section>

      {/* Product Showcase */}
      <section className="w-full px-4 sm:px-6 lg:px-10 pb-10">
        {/* <ProductShowCase /> */}
        <FeatureCard/>
      </section>

    </main>
  );
};

export default Home;