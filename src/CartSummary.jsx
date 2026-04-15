import React from "react";

function CartSummary({ cart, total }) {
  if (cart.length === 0) {
    return <h2>Cart is empty</h2>;
  }

  return (
  
    <div className="cart-summary">
      <h2>Cart Items</h2>
      {cart.map((item, index) => (
        <div key={index}>
          <p>
            {item.name} - ₹{item.price}
          </p>
        </div>
      ))}
      <h3>Total: ₹{total}</h3>
    </div>
  );
}

export default CartSummary;