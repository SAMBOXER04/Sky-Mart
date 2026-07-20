import React from "react";
import { useNavigate } from "react-router";

const About = () => {
  const navigate = useNavigate();

  const team = [
    {
      name: "Ankit Singh",
      role: "Founder & CEO",
      initial:"A",
      color: "bg-lime-400",
      textColor: "text-black",
    },
    {
      name: "Shivani Yadav",
      role: "Head of Product",
      initial:"S",
      color: "bg-blue-500",
      textColor: "text-white",
    },
    {
      name: "Aakriti Singh",
      role: "Lead Engineer",
      initial:"A",
      color: "bg-purple-500",
      textColor: "text-white",
    },
    {
      name: "Aditya Singh",
      role: "Design Director",
      initial:"A",
      color: "bg-rose-500",
      textColor: "text-white",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Hero Section */}
      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto text-center">

          <p className="text-blue-500 font-semibold uppercase tracking-wider mb-3">
            About Sky Mart
          </p>

          <h1 className="text-4xl md:text-5xl font-bold">
            Shopping Made
            <span className="text-blue-500"> Simple & Better</span>
          </h1>

          <p className="max-w-2xl mx-auto mt-6 text-slate-400 text-lg leading-relaxed">
            Sky Mart is a modern online shopping platform designed to make
            your shopping experience simple, convenient, and enjoyable.
          </p>

        </div>
      </section>

      {/* About Content */}
      <section className="px-6 pb-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <div>
            <h2 className="text-3xl font-bold mb-6">
              Your Trusted Online
              <span className="text-blue-500"> Shopping Partner</span>
            </h2>

            <p className="text-slate-400 leading-relaxed mb-5">
              At Sky Mart, we believe online shopping should be easy,
              reliable, and accessible to everyone. Our platform brings
              a wide range of quality products together in one place.
            </p>

            <p className="text-slate-400 leading-relaxed">
              From electronics and accessories to everyday essentials,
              we aim to provide a smooth shopping experience with
              simple navigation, secure login, and convenient cart
              management.
            </p>
          </div>

          {/* Right Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl">
            <div className="grid grid-cols-2 gap-6">

              <div className="bg-slate-800 rounded-xl p-6 text-center">
                <h3 className="text-3xl font-bold text-blue-500">
                  100+
                </h3>
                <p className="text-slate-400 mt-2">
                  Products
                </p>
              </div>

              <div className="bg-slate-800 rounded-xl p-6 text-center">
                <h3 className="text-3xl font-bold text-blue-500">
                  24/7
                </h3>
                <p className="text-slate-400 mt-2">
                  Shopping
                </p>
              </div>

              <div className="bg-slate-800 rounded-xl p-6 text-center">
                <h3 className="text-3xl font-bold text-blue-500">
                  100%
                </h3>
                <p className="text-slate-400 mt-2">
                  Secure
                </p>
              </div>

              <div className="bg-slate-800 rounded-xl p-6 text-center">
                <h3 className="text-3xl font-bold text-blue-500">
                  Fast
                </h3>
                <p className="text-slate-400 mt-2">
                  Experience
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-slate-900 border-y border-slate-800 px-6 py-20">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">
              Why Choose <span className="text-blue-500">Sky Mart?</span>
            </h2>

            <p className="text-slate-400 mt-4">
              Everything you need for a better online shopping experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <div className="bg-slate-800 border border-slate-700 rounded-2xl p-7 hover:border-blue-500 transition">
              <div className="text-4xl mb-5">
                🛍️
              </div>

              <h3 className="text-xl font-semibold mb-3">
                Wide Range of Products
              </h3>

              <p className="text-slate-400 leading-relaxed">
                Discover a variety of products designed to meet your
                everyday needs.
              </p>
            </div>

            <div className="bg-slate-800 border border-slate-700 rounded-2xl p-7 hover:border-blue-500 transition">
              <div className="text-4xl mb-5">
                🔒
              </div>

              <h3 className="text-xl font-semibold mb-3">
                Secure Shopping
              </h3>

              <p className="text-slate-400 leading-relaxed">
                Your account and shopping experience are designed with
                security and simplicity in mind.
              </p>
            </div>

            <div className="bg-slate-800 border border-slate-700 rounded-2xl p-7 hover:border-blue-500 transition">
              <div className="text-4xl mb-5">
                ⚡
              </div>

              <h3 className="text-xl font-semibold mb-3">
                Smooth Experience
              </h3>

              <p className="text-slate-400 leading-relaxed">
                Browse products, add items to your cart, and enjoy a
                simple and intuitive shopping experience.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* Mission */}
      <section className="px-6 py-20">

        <div className="max-w-4xl mx-auto text-center">

          <h2 className="text-3xl font-bold mb-6">
            Our <span className="text-blue-500">Mission</span>
          </h2>

          <p className="text-slate-400 text-lg leading-relaxed">
            Our mission is to create a simple, modern, and user-friendly
            shopping platform where customers can discover products
            easily and shop with confidence.
          </p>

        </div>

      </section>

      {/* Meet The Team */}
      <section className="px-6 pb-20">

        <div className="max-w-7xl mx-auto">

          <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
            Meet the Team
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

            {team.map((member) => (
              <div
                key={member.name}
                className="border border-slate-700 rounded-2xl p-6 text-center hover:border-blue-500 transition duration-300"
              >

                <div
                  className={`w-16 h-16 mx-auto mb-5 rounded-2xl flex items-center justify-center text-2xl font-bold ${member.color} ${member.textColor}`}
                >
                  {member.initial}
                </div>

                <h3 className="text-white font-semibold text-lg">
                  {member.name}
                </h3>

                <p className="text-slate-500 mt-1">
                  {member.role}
                </p>

              </div>
            ))}

          </div>

        </div>

        {/* CTA */}
        <div className="max-w-7xl mx-auto mt-16 border border-blue-500/30 rounded-3xl py-12 px-6 text-center">

          <h2 className="text-3xl md:text-4xl font-bold">
            Ready to shop?
          </h2>

          <p className="text-slate-400 mt-4 text-lg">
            Explore thousands of products at unbeatable prices.
          </p>

          <button
            onClick={() => navigate("/shop")}
            className="mt-8 px-8 py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg transition"
          >
            Browse Products <span className="ml-2">→</span>
          </button>

        </div>

      </section>

    </div>
  );
};

export default About;