import { Outlet } from "react-router";
import Footer from "../components/layout/Footer";
import Header from "../components/layout/Header";
import React from "react";
import CartContextProvider from "../components/context/context";

const Welcome = () => {

  return (
    <CartContextProvider>
      <div className="welcome">
        <Header />
        <main>
          <Outlet />
        </main>
        <Footer />
      </div>
    </CartContextProvider>
  );
};

export default Welcome;
