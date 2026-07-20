import React from "react";
import { Outlet } from "react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CartSidebar from "../components/CartSideBar";

const Layout = () => {
  return (
    <div className="min-h-screen bg-slate-950">

      <Navbar />

     <Outlet/>

      <Footer />

      <CartSidebar/>

    </div>
  );
};

export default Layout;