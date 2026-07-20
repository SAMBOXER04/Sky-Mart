import React, { useContext } from "react";

import { MyShop } from "../context/MyApp";
import ProductCard from "../components/ProductCard";



const ShopHero = () => {
  const { products } = useContext(MyShop);

  

  

  return (
    <div className="min-h-screen w-full bg-slate-950 px-6 py-8 gap-4 flex flex-col">



      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <h1 className="text-3xl font-bold text-white mb-8">
          Shop Products
        </h1>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

          {products.map((elem) => (
            <ProductCard
              key={elem.id}
              product={elem}
            />
          ))}

        </div>

      </div>
      

    </div>
  );
};

export default ShopHero;