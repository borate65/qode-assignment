
import React from "react";
import Navbar from "./Navbar";

const Layout = ({ children }) => (
  <div className="app-shell">
    <Navbar />
    <main className="main-pane">
      {children}
    </main>
  </div>
);

export default Layout;
