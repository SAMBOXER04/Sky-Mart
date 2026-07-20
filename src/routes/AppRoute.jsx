import React from "react";
import {
  Route,
  Routes,
  Navigate,
} from "react-router";

import Login from "../pages/Login";
import Register from "../pages/Register";
import Home from "../pages/Home";
import Shop from "../pages/Shop";
import About from "../pages/About";

import ProtectedRoute from "./ProtectedRoute";
import Layout from "../routes/Layout";

const AppRoute = () => {
  return (
    <Routes>

      
      <Route path="/"element={<Navigate to="/login" replace />}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route element={
        <ProtectedRoute> <Layout/> </ProtectedRoute>
      }>
      <Route path="/home" element={<Home/>}/>
      <Route path="/shop" element={<Shop/>}/>
      <Route path="/about" element={<About/>}/>
      </Route>

    </Routes>
  );
};

export default AppRoute;

     
      

        

      

    