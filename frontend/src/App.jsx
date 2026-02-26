import React from "react";
import Home from "./pages/Home";
import "./App.css";
import { Routes, Route } from "react-router-dom";
import Personal from "./pages/Personal";
import Shared from "./pages/Shared";
const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/personal" element={<Personal />} />
      <Route path="/shared" element={<Shared />} />
    </Routes>
  );
};

export default App;
