import React, { useContext } from "react";
import { useNavigate } from "react-router";
import { MyShop } from "../context/MyApp";

const ProductShowCase = () => {
  const { products, cartitems, setCartitems, setCartOpen } =
    useContext(MyShop);

  const navigate = useNavigate();

  // Top rated products
  const topRated = products.slice(0, 5);

  // New arrivals
  const newArrivals = products.slice(-5).reverse();

  const addToCart = (product) => {
    const isAlreadyInCart = cartitems.find(
      (item) => item.id === product.id
    );

    if (isAlreadyInCart) {
      setCartOpen(true);
      return;
    }

    setCartitems((prevItems) => [
      ...prevItems,
      {
        ...product,
        quantity: 1,
      },
    ]);

    setCartOpen(true);
  };

  return (
    <section className="bg-[#0f0f0f] px-6 md:px-12 py-12">

      {/* Product Sections */}
      <div className="grid lg:grid-cols-2 gap-8">

        {/* Top Rated */}
        <ProductList
          title="Top Rated"
          icon="⭐"
          products={topRated}
          addToCart={addToCart}
          navigate={navigate}
        />

        {/* New Arrivals */}
        <ProductList
          title="New Arrivals"
          icon="⚡"
          products={newArrivals}
          addToCart={addToCart}
          navigate={navigate}
        />

      </div>

      {/* Features */}
      <div className="grid md:grid-cols-3 gap-5 mt-12">

        <FeatureCard
          icon="⚡"
          title="Fast Delivery"
          description="Same-day on select items"
          iconColor="text-lime-400"
        />

        <FeatureCard
          icon="🛡"
          title="Secure Payments"
          description="100% encrypted checkout"
          iconColor="text-blue-400"
        />

        <FeatureCard
          icon="🏷"
          title="Best Prices"
          description="Price-match guarantee"
          iconColor="text-emerald-400"
        />

      </div>

    </section>
  );
};

const ProductList = ({
  title,
  icon,
  products,
  addToCart,
  navigate,
}) => {
  return (
    <div className="bg-white rounded-[28px] p-7">

      {/* Header */}
      <div className="flex items-center justify-between mb-7">

        <h2 className="text-2xl font-semibold text-slate-950 flex items-center gap-3">
          <span>{icon}</span>
          {title}
        </h2>

        <button
          onClick={() => navigate("/shop")}
          className="text-lime-500 hover:text-lime-600 font-medium"
        >
          See all →
        </button>

      </div>

      {/* Products */}
      <div className="space-y-3">

        {products.map((product) => (

          <div
            key={product.id}
            className="flex items-center justify-between border border-slate-200 rounded-2xl px-5 py-4 hover:border-lime-400 transition"
          >

            {/* Product Info */}
            <div className="flex items-center gap-5">

              <div className="w-12 h-12 flex items-center justify-center">

                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-contain"
                />

              </div>

              <p className="text-lime-500 font-medium text-lg">
                ₹{product.price}
              </p>

            </div>

            {/* Add to Cart */}
            <button
              onClick={() => addToCart(product)}
              className="w-10 h-10 rounded-xl bg-lime-50 hover:bg-lime-100 text-lime-500 flex items-center justify-center transition"
            >
              🛒
            </button>

          </div>

        ))}

      </div>

    </div>
  );
};

const FeatureCard = ({
  icon,
  title,
  description,
  iconColor,
}) => {
  return (
    <div className="border border-slate-700 rounded-2xl p-6 flex items-center gap-5">

      <span className={`text-3xl ${iconColor}`}>
        {icon}
      </span>

      <div>
        <h3 className="text-white font-semibold text-lg">
          {title}
        </h3>

        <p className="text-slate-500">
          {description}
        </p>
      </div>

    </div>
  );
};

export default ProductShowCase;