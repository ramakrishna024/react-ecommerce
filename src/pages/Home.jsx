import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import "../pages/Page.css";

let Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState(null);     // Error state

  const [searchTerm, setSearchTerm] = useState("");       // Search input
  const [categoryFilter, setCategoryFilter] = useState(""); // Category filter

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("https://fakestoreapi.com/products");
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setProducts(data);
      } catch (err) {
        console.error("Error fetching products:", err);
        setError("Failed to load products. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Convert USD to INR
  const usdToInr = (usd) => (usd * 83).toFixed(2);

  // Get unique categories for filter dropdown
  const categories = [...new Set(products.map(p => p.category))];

  // Filter products based on search and category
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter ? product.category === categoryFilter : true;
    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return <p style={{ textAlign: 'center', marginTop: '50px' }}>Loading products...</p>;
  }

  if (error) {
    return <p style={{ textAlign: 'center', marginTop: '50px', color: 'red' }}>{error}</p>;
  }

  return (
    <div>
      {/* Hero Banner */}
      <div className="hero-banner">
        <h1>Welcome to Tech Hive World</h1>
        <p>Shop the latest products & amazing deals!</p>
      </div>

      {/* Filters */}
      <div className="filter-container">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
          <option value="">All Categories</option>
          {categories.map((cat, index) => (
            <option key={index} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Featured Products Section */}
      <h2 className="section-title">Featured Products</h2>
      <div className="products-grid">
        {filteredProducts.length ? (
          filteredProducts.map(product => (
            <ProductCard key={product.id} product={{ ...product, price: usdToInr(product.price) }} />
          ))
        ) : (
          <p style={{ textAlign: "center", marginTop: "20px" }}>No products found.</p>
        )}
      </div>
    </div>
  );
};

export default Home;
