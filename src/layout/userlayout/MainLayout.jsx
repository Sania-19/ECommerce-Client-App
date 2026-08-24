import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import { Outlet } from "react-router";
import ContextProvider from "../../common/ContextProvider";

const MainLayout = () => {
  return (
    <div>
    <ContextProvider>
      <Header />
      <div>
             <Outlet />
      </div>
      </ContextProvider>
      <Footer />
    </div>
  );
};

export default MainLayout;
