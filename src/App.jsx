import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import Welcome from "./components/Welcome";
import Register from "./components/Register";
import Login from "./components/Login";
import WelcomeMenu from "./components/WelcomeMenu";  // ✅ Added

// Remove or add Footer only if you have it
// import Footer from "./components/Footer";

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/menu" element={<WelcomeMenu />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
        {/* <Footer /> */}
      </div>
    </BrowserRouter>
  );
}

export default App;
