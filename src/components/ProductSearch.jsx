import React, { useContext } from "react";
import { MyShop } from "../context/MyApp";

const ProductSearch = ({ categories }) => {
  const {
    search,
    setSearch,
    category,
    setCategory,
    sort,
    setSort,
  } = useContext(MyShop);

  return (
    <div className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        {/* Search */}
        <div className="relative">

          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-400 text-xl">
            🔍
          </span>

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
            }}
            className="
              w-full bg-slate-800 border border-slate-700 rounded-xl  px-12 py-3  text-white  placeholder-slate-500  outline-none  transition  focus:border-blue-500  focus:ring-1  focus:ring-blue-500 "
          />

        </div>


        {/* Category */}
        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
          }}
          className="  w-full  bg-slate-800  border border-slate-700  rounded-xl   px-4 py-3  text-white  outline-none   cursor-pointer  transition  focus:border-blue-500   focus:ring-1   focus:ring-blue-500"
        >

          {categories.map((item) => (
            <option
              key={item}
              value={item}
              className="bg-slate-900 text-white"
            >
              {item}
            </option>
          ))}

        </select>


        {/* Sort */}
        <select
          value={sort}
          onChange={(e) => {
            setSort(e.target.value);
          }}
          className="w-full   bg-slate-800   border border-slate-700   rounded-xl   px-4 py-3   text-white   outline-none   cursor-pointer   transition   focus:border-blue-500   focus:ring-1   focus:ring-blue-500 "
        >

          <option value="Featured">
            Featured
          </option>

          <option value="Price: Low to High">
            Price: Low to High
          </option>

          <option value="Price: High to Low">
            Price: High to Low
          </option>

        </select>

      </div>

    </div>
  );
};

export default ProductSearch;