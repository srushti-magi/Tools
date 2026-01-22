import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/header/header";
import Sidebar from "./components/sidebar/sidebar";
import GST from "./components/gst";
import Discount from "./pages/Discount";
import "./App.css"


function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Sidebar />

        <div className="main-content">
          <Header />

          <div className="page-content">
            <Routes>
              <Route path="/" element={<h2>Dashboard</h2>} />
              <Route path="/gst" element={<GST />} />
              <Route path="/discount" element={<Discount />} />
              <Route path="/reports" element={<h2>Reports</h2>} />
            </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;

