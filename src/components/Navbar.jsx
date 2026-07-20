import React, { useContext } from "react";
import { useNavigate } from "react-router";
import { MyShop } from "../context/MyApp";

const Navbar = () => {
  const navigate = useNavigate();
  let {setCartOpen}=  useContext(MyShop)

  const loggedInUser = JSON.parse(
    localStorage.getItem("loggedInUser")
  );

  const logout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/login");
  };

  return (
    <nav className="bg-slate-900 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <h1
          onClick={() => navigate("/home")}
          className="text-2xl font-bold text-white cursor-pointer"
        >
          Sky <span className="text-blue-500">Mart</span>
        </h1>

        {/* Links */}
        <div className="flex gap-8">
          <button
            onClick={() => navigate("/home")}
            className="text-slate-300 hover:text-blue-500"
          >
            Home
          </button>

           <button
            onClick={() => navigate("/shop")}
            className="text-slate-300 hover:text-blue-500"
          >
            Shop
          </button>

          <button
            onClick={() => navigate("/about")}
            className="text-slate-300 hover:text-blue-500"
          >
            About
          </button>

         
        </div>

        {/* User Section */}
        <div className="flex items-center gap-4">

          {/* Profile */}
          <div className="flex items-center gap-2 text-white">

            <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center font-bold">
              {loggedInUser?.name
                ?.charAt(0)
                .toUpperCase()}
            </div>

            <span>
              {loggedInUser?.name}
            </span>

          </div>

          {/* Cart */}
          <button
            onClick={() => setCartOpen(true)}
            className="bg-slate-800 px-4 py-2 rounded-lg text-white hover:bg-blue-600"
          >
            🛒 Cart
          </button>

          {/* Logout */}
          <button
            onClick={logout}
            className="bg-red-600 px-4 py-2 rounded-lg text-white hover:bg-red-700"
          >
            Logout
          </button>

        </div>

      </div>
    </nav>
  );
};

export default Navbar;