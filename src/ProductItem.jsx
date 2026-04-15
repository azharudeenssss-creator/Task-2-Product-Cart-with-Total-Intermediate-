import React from "react";

function ProductItem({ product, addToCart }) {
  return (
    <div className="product-card">
  <h3>{product.name}</h3>
  <p className="price">₹{product.price}</p>
  <button className="amazon-btn" onClick={() => addToCart(product)}>
    Add to Cart
  </button>
</div>
  );
}

export default ProductItem;