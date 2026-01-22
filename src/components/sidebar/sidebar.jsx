import React from "react";
import { NavLink } from "react-router-dom";
import "../../components/Layout.css";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h3 className="logo">My App</h3>

      <ul>
        <li>
          <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
            Dashboard
          </NavLink>
        </li>

        <li>
          <NavLink to="/gst" className={({ isActive }) => (isActive ? "active" : "")}>
            GST Calculator
          </NavLink>
        </li>

        {/* ✅ DISCOUNT ADDED HERE */}
        <li>
          <NavLink
            to="/discount"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Discount Calculator
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/reports"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Reports
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
