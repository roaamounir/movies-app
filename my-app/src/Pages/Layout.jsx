import React from "react";
import Nav from "../component/Nav";
import { Outlet } from "react-router-dom";

const Layout = () => (
  <>
    <Nav />
    <main style={{ padding: "20px" }}>
      <Outlet />
    </main>
  </>
);

export default Layout;
