import React from "react";

import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import { Route, Routes } from "react-router-dom";
import "./App.css";
const App = () => {
  return (
    <Routes>
      <Route path="/" element={<ProductList />} />
      <Route path="/cart" element={<Cart />} />
    </Routes>
  );
};

export default App;
