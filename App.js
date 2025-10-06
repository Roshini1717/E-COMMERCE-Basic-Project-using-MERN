import React from "react";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import ProductModal from "./components/ProductModal";
import Checkout from "./components/Checkout";
import "./App.css";

function App() {
  return (
    <div>
      <h1 style={{ textAlign:"center" }}>E-Commerce Web Application</h1>
      <ProductList />
      <ProductModal />
      <Cart />
      <Checkout />
    </div>
  );
}

export default App;
