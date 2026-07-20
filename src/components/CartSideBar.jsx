import React, { useContext } from "react";
import { useNavigate } from "react-router";
import { MyShop } from "../context/MyApp";

const CartSidebar = () => {
  const { cartOpen, setCartOpen, cartitems ,incrementQuantity,decrementQuantity,removeProduct,totalPrice} = useContext(MyShop);

  const navigate = useNavigate();



  const browseProducts = () => {
    setCartOpen(false);
    navigate("/shop");
  };

   return (
    <>
      {/* Overlay */}
      {cartOpen && (
        <div
          onClick={() => setCartOpen(false)}
          className="fixed inset-0 bg-black/60 z-40"
        ></div>
      )}

      {/* Cart Sidebar */}
      <div
        className={`fixed top-0 right-0 z-50 h-screen w-full sm:w-[420px] bg-slate-950 border-l border-slate-800 transition-transform duration-300 flex flex-col ${
          cartOpen
            ? "translate-x-0"
            : "translate-x-full"
        }`}
      >

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-800">

          <h2 className="text-xl font-semibold text-white">
            Your Cart
          </h2>

          <button
            onClick={() => setCartOpen(false)}
            className="text-2xl text-slate-400 hover:text-white"
          >
            ×
          </button>

        </div>

        {/* Empty Cart */}
        {cartitems.length === 0 ? (

          <div className="flex-1 flex flex-col items-center justify-center text-center px-6">

            <div className="w-24 h-24 rounded-[28px] bg-slate-900 border border-slate-700 flex items-center justify-center mb-7 text-5xl">
              🛒
            </div>

            <h3 className="text-2xl font-semibold text-slate-200">
              Cart is empty
            </h3>

            <p className="text-lg text-slate-500 mt-2">
              Go shop something cool!
            </p>

            <button
              onClick={browseProducts}
              className="mt-8 px-8 py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg transition duration-300"
            >
              Browse Products
            </button>

          </div>

        ) : (

          <>
            {/* Cart Products */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">

              {cartitems.map((item) => (

                <div
                  key={item.id}
                  className="bg-slate-900 border border-slate-800 rounded-xl p-4"
                >

                  {/* Product Info */}
                  <div className="flex gap-4">

                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-20 h-20 object-contain bg-white rounded-lg p-2"
                    />

                    <div className="flex-1">

                      <h3 className="text-white font-medium line-clamp-2">
                        {item.title}
                      </h3>

                      <p className="text-blue-500 font-semibold mt-2">
                        ₹{item.price.toFixed(2)}
                      </p>

                    </div>

                  </div>

                  {/* Quantity + Remove */}
                  <div className="flex items-center justify-between mt-4">

                    {/* Quantity Buttons */}
                    <div className="flex items-center gap-3">

                      <button
                        onClick={() => decrementQuantity(item.id)}
                        className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-lg"
                      >
                        −
                      </button>

                      <span className="text-white font-semibold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => incrementQuantity(item.id)}
                        className="w-8 h-8 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-lg"
                      >
                        +
                      </button>

                    </div>

                    {/* Remove */}
                    <button
                      onClick={() => removeProduct(item.id)}
                      className="text-red-400 hover:text-red-300 text-sm"
                    >
                      Remove
                    </button>

                  </div>

                  {/* Item Total */}
                  <div className="text-right mt-3">

                    <span className="text-slate-400 text-sm">
                      Item Total:{" "}
                    </span>

                    <span className="text-white font-semibold">
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </span>

                  </div>

                </div>

              ))}

            </div>

            {/* Bottom Total */}
            <div className="border-t border-slate-800 bg-slate-900 p-5">

              <div className="flex justify-between items-center mb-4">

                <span className="text-slate-400 text-lg">
                  Total
                </span>

                <span className="text-2xl font-bold text-blue-500">
                  ₹{totalPrice.toFixed(2)}
                </span>

              </div>

              <button
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition"
              >
                Proceed to Checkout
              </button>

            </div>
          </>

        )}

      </div>
    </>
  );
};

export default CartSidebar;