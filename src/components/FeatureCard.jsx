import React from "react";

const FeatureCard = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-12">

      {/* Fast Delivery */}
      <div className="border border-slate-700 rounded-2xl p-6 flex items-center gap-5">
        <span className="text-3xl text-lime-400">
          ⚡
        </span>

        <div>
          <h3 className="text-white font-semibold text-lg">
            Fast Delivery
          </h3>

          <p className="text-slate-500">
            Same-day on select items
          </p>
        </div>
      </div>

      {/* Secure Payments */}
      <div className="border border-slate-700 rounded-2xl p-6 flex items-center gap-5">
        <span className="text-3xl text-blue-400">
          🛡
        </span>

        <div>
          <h3 className="text-white font-semibold text-lg">
            Secure Payments
          </h3>

          <p className="text-slate-500">
            100% encrypted checkout
          </p>
        </div>
      </div>

      {/* Best Prices */}
      <div className="border border-slate-700 rounded-2xl p-6 flex items-center gap-5">
        <span className="text-3xl text-emerald-400">
          🏷
        </span>

        <div>
          <h3 className="text-white font-semibold text-lg">
            Best Prices
          </h3>

          <p className="text-slate-500">
            Price-match guarantee
          </p>
        </div>
      </div>

    </div>
  );
};

export default FeatureCard;