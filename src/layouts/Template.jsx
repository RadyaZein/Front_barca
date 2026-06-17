import React from "react";
import { Outlet } from "react-router-dom";
import NavbarComp from "../components/layout/NavbarComp";
import FooterComp from "../components/layout/FooterComp";

const Template = () => {
  return (
    <div className="flex flex-col min-h-screen bg-barca-light">
      {}
      <NavbarComp />

      {}
      <main className="flex-grow">
        <Outlet />
      </main>

      {}
      <FooterComp />
    </div>
  );
};

export default Template;
