import React from "react";
import "../components/Components.css";
import { addToCart } from "../services/CartUtils";

const ProductCard = ({ product }) => {
  const usdToInr = (usd) => (usd * 83).toFixed(2);

  const handleAddToCart = () => {
    addToCart({ ...product, price: parseFloat(usdToInr(product.price)) });
    alert("Product added to cart!");
  };

  return (
    <div className="card">
      <img src={product.image} alt={product.title} className="product-image" />
      <h3 className="product-title">{product.title}</h3>
      <p className="product-price">₹ {usdToInr(product.price)}</p>
      <button className="add-to-cart" onClick={handleAddToCart}>Add to Cart</button>
    </div>
  );
};

export default ProductCard;
