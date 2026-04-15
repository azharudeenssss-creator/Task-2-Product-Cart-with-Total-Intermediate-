import React, { useState, useEffect } from "react";
import ProductList from "./ProductList";
import CartSummary from "./CartSummary";
import logo from "./assets/logo.jpg"; // Make sure file exists

const productsData = [
  { id: 1, name: "Shoes", price: 2000 },
  { id: 2, name: "Bag", price: 1500 },
  { id: 3, name: "Watch", price: 3000 }
];

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  useEffect(() => {
    document.title = `Total: ₹${total}`;
  }, [total]);

  return (
    <>
      {/* Navbar */}
      <div className="navbar">
        <div className="logo-section">
          <img src={logo} alt="AzizProduct Logo" className="logo-img" />
         <span className="brand-name">
  <span style={{ color: "#ff9900" }}> AZIZ PRODUCT</span>
</span>
        </div>

        <div className="cart-icon">
          🛒 <span>{cart.length}</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="app">
        <ProductList products={productsData} addToCart={addToCart} />
        <CartSummary cart={cart} total={total} />
      </div>
    </>
  );
}

export default App;