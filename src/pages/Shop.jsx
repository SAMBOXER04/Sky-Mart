import React, { useContext } from "react";

import { MyShop } from "../context/MyApp";
import ProductCard from "../components/ProductCard";
import ProductSearch from "../components/ProductSearch";
import ShopHero from "../components/ShopHero";


const Shop = () => {
  const {products,search,category,sort,} = useContext(MyShop);

  

  // Categories
  const categories = ["All Categories",...products.map((item) => item.category)
      .filter(
        (category, index, array) =>array.indexOf(category) === index
      ),
  ];

  // Filter products
  let filterProducts = products.filter((item) => {
    const matchSearch = item.title.toLowerCase().includes(search.toLowerCase());

    const matchCategory =category === "All Categories" ||item.category === category;

    return matchSearch && matchCategory;
  });

  // Sort products
  if (sort === "Price: Low to High") 
    {
    filterProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "Price: High to Low") 
    {
    filterProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <div className="min-h-screen w-full bg-slate-950 px-6 py-8">

      <div className="max-w-7xl mx-auto">

        {/* Search and Filter */}
        <div className="mb-8">
          <ProductSearch categories={categories} />
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">

          {filterProducts.map((elem) => (
            <ProductCard
              key={elem.id}
              product={elem}
            />
          ))}

        </div>

        <ShopHero/>

      </div>

    </div>
  );
};

export default Shop;