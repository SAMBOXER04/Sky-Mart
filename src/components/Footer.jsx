import React from "react";
import { useNavigate } from "react-router";

const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-300">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold text-white">
              Sky <span className="text-blue-500">Mart</span>
            </h2>

            <p className="mt-4 text-slate-400 leading-relaxed">
              Your one-stop destination for quality products,
              great prices, and a smooth shopping experience.
            </p>

            <div className="flex gap-4 mt-6">

              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-800 hover:bg-blue-600 transition"
              >
                f
              </a>

              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-800 hover:bg-blue-600 transition"
              >
                𝕏
              </a>

              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-800 hover:bg-blue-600 transition"
              >
                in
              </a>

            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => navigate("/home")}
                  className="hover:text-blue-500 transition"
                >
                  Home
                </button>
              </li>

              <li>
                <button
                  onClick={() => navigate("/shop")}
                  className="hover:text-blue-500 transition"
                >
                  Shop
                </button>
              </li>

              <li>
                <button
                  onClick={() => navigate("/about")}
                  className="hover:text-blue-500 transition"
                >
                  About Us
                </button>
              </li>

              <li>
                <button
                  onClick={() => navigate("/contact")}
                  className="hover:text-blue-500 transition"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">
              Customer Service
            </h3>

            <ul className="space-y-3">
              <li className="hover:text-blue-500 cursor-pointer transition">
                Help Center
              </li>

              <li className="hover:text-blue-500 cursor-pointer transition">
                Shipping Information
              </li>

              <li className="hover:text-blue-500 cursor-pointer transition">
                Return Policy
              </li>

              <li className="hover:text-blue-500 cursor-pointer transition">
                Privacy Policy
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">
              Contact Us
            </h3>

            <ul className="space-y-4 text-slate-400">

              <li className="flex gap-3">
                <span>📍</span>
                <span>Prayagraj, Uttar Pradesh, India</span>
              </li>

              <li className="flex gap-3">
                <span>📧</span>
                <span>support@skymart.com</span>
              </li>

              <li className="flex gap-3">
                <span>📞</span>
                <span>+91 98765 43210</span>
              </li>

            </ul>
          </div>

        </div>

      </div>

      {/* Bottom Footer */}
      <div className="border-t border-slate-800">

        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-3">

          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Sky Mart. All rights reserved.
          </p>

          <p className="text-sm text-slate-500">
            Made with ❤️ for better shopping
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;