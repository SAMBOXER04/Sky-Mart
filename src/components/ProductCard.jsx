import React, { useContext } from "react";
import { MyShop } from "../context/MyApp";

const ProductCard = ({product}) => {
   let {cartitems, setCartitems,setCartOpen}=  useContext(MyShop)

   const isInCart = cartitems.find((val)=>val.id===product.id)

   const addToCart =()=>{
    if(isInCart)
    {
      setCartOpen(true)
      return
    }

    setCartitems((prevItems)=>[...prevItems,{...product,quantity:1,}])

    setCartOpen(true)
   }

  return (
    <div className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-blue-500/20 hover:-translate-y-1 transition duration-300">

      {/* Product Image */}
      <div className="h-64 bg-slate-800 flex items-center justify-center p-4">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-contain"
        />
      </div>

      {/* Product Details */}
      <div className="p-5">

        {/* Category */}
        <span className="inline-block text-xs font-medium text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full mb-3">
          {product.category}
        </span>

        {/* Title */}
        <h2 className="text-xl font-semibold text-white truncate">
          {product.title}
        </h2>

        {/* Description */}
        <p className="text-slate-400 text-sm mt-2 line-clamp-2">
          {product.description}
        </p>

        {/* Price & Button */}
        <div className="flex items-center justify-between mt-5">

          <span className="text-2xl font-bold text-blue-500">
            ₹{product.price}
          </span>

          <button 
          onClick={addToCart}
          className={`bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition 
          ${isInCart ? "bg-slate-700 text-slate-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700 text-white" } `}>
           

           {isInCart? "Added to cart":"Add to cart"}
          </button>

        </div>

      </div>
    </div>
  );
};

export default ProductCard;