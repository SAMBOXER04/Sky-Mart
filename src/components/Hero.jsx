import React from "react";
import { useNavigate } from "react-router";

const Hero = () => {
  const navigate = useNavigate();

  const loggedInUser = JSON.parse(
    localStorage.getItem("loggedInUser")
  );

  const userName = loggedInUser?.name || "Shopper";

  return (
    <section className="px-6 py-8 bg-slate-950">

      <div className="max-w-7xl mx-auto">

        {/* Hero Card */}
        <div className="relative overflow-hidden rounded-[28px] border border-slate-700 bg-[#0b0f14] px-8 py-12 md:px-14 md:py-16">

          {/* Grid Background */}
          <div className="absolute inset-0 opacity-30 pointer-events-none"
            style={{
              backgroundImage: `
                linear-gradient(to right, #334155 1px, transparent 1px),
                linear-gradient(to bottom, #334155 1px, transparent 1px)
              `,
              backgroundSize: "50px 50px",
            }}
          />

          {/* Content */}
          <div className="relative z-10 flex flex-col lg:flex-row justify-between gap-12">

            {/* Left Content */}
            <div className="max-w-2xl">

              <p className="text-blue-400 uppercase tracking-widest text-sm font-medium mb-5">
                Good Afternoon 👋
              </p>

              <h1 className="text-5xl md:text-6xl font-bold leading-tight text-white">
                Welcome back,
                <br />

                <span className="text-blue-500">
                  {userName}!
                </span>
              </h1>

              <p className="mt-6 text-lg text-slate-400 max-w-xl leading-relaxed">
                Discover today's picks — hand-curated products
                across electronics, fashion, and more.
              </p>

              {/* Buttons */}
              <div className="flex flex-wrap gap-4 mt-8">

                <button
                  onClick={() => navigate("/shop")}
                  className="px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition flex items-center gap-3"
                >
                  Shop Now
                  <span className="text-xl">→</span>
                </button>

                <button
                  onClick={() => navigate("/shop")}
                  className="px-7 py-3.5 rounded-xl border border-slate-700 hover:border-blue-500 text-slate-300 hover:text-white transition"
                >
                  View All Products
                </button>

              </div>

            </div>

            {/* Right Stats */}
            <div className="relative z-10 flex flex-col gap-4 min-w-[190px]">

              {/* Products */}
              <div className="rounded-2xl border border-blue-500/40 bg-blue-500/10 px-8 py-6 text-center">

                <h2 className="text-4xl font-bold text-blue-500">
                  20+
                </h2>

                <p className="text-sm text-slate-400 mt-1">
                  Products Available
                </p>

              </div>

              {/* Delivery */}
              <div className="rounded-2xl border border-slate-600 bg-slate-900/50 px-8 py-6 text-center">

                <h2 className="text-3xl font-bold text-white">
                  Free
                </h2>

                <p className="text-sm text-slate-400 mt-1">
                  Delivery on ₹999+
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Hero;