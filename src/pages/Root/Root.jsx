import React from "react";
import Home from "../Home/Home";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import { Outlet } from "react-router-dom";

const Root = () => {
  return (
    <div className="container mx-auto max-w-screen-lg">
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
};

export default Root;
