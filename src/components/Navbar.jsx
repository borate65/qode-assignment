
import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => (
  <aside className="sidebar">
    <div className="logo">capitalmind <span>premium</span></div>
    <nav>
      <NavLink to="/" end className="nav-item">Home</NavLink>
      <NavLink to="/portfolio" className="nav-item">Portfolios</NavLink>
    </nav>
  </aside>
);

export default Navbar;
