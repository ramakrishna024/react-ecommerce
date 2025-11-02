import React, { useEffect, useState } from "react";
import "../pages/Page.css";

export default function ManageProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [newProduct, setNewProduct] = useState({ title: "", price: "", category: "" });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editProductData, setEditProductData] = useState({ id: null, title: "", price: "", category: "" });

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("https://fakestoreapi.com/products");
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        setProducts(data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch products.");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const usdToInr = (usd) => (usd * 83).toFixed(2);

  // Delete product
  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    setProducts(products.filter(p => p.id !== id));
    alert("Product deleted successfully!");
  };

  // Add product
  const handleChange = (e) => setNewProduct({ ...newProduct, [e.target.name]: e.target.value });

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newProduct.title || !newProduct.price || !newProduct.category) {
      alert("Please fill all fields!");
      return;
    }
    const newId = products.length ? Math.max(...products.map(p => p.id)) + 1 : 1;
    setProducts([{ id: newId, ...newProduct, price: parseFloat(newProduct.price) }, ...products]);
    alert("Product added successfully!");
    setNewProduct({ title: "", price: "", category: "" });
  };

  // Open modal for editing
  const handleEditClick = (product) => {
    setEditProductData({ ...product });
    setIsModalOpen(true);
  };

  // Handle modal input change
  const handleEditChange = (e) => {
    setEditProductData({ ...editProductData, [e.target.name]: e.target.value });
  };

  // Save changes from modal
  const handleEditSave = () => {
    const updatedProducts = products.map(p =>
      p.id === editProductData.id
        ? { ...p, ...editProductData, price: parseFloat(editProductData.price) }
        : p
    );
    setProducts(updatedProducts);
    setIsModalOpen(false);
    alert("Product updated successfully!");
  };

  // Close modal without saving
  const handleModalClose = () => setIsModalOpen(false);

  if (loading) return <p style={{ textAlign: "center", marginTop: "50px" }}>Loading products...</p>;
  if (error) return <p style={{ textAlign: "center", marginTop: "50px", color: "red" }}>{error}</p>;

  return (
    <div className="page-container">
      <div className="page-card" style={{ width: "100%", maxWidth: "900px" }}>
        <h2>Manage Products</h2>

        {/* Add Product Form */}
        <form onSubmit={handleAddProduct} className="add-product-form">
          <input
            type="text"
            name="title"
            value={newProduct.title}
            onChange={handleChange}
            placeholder="Product Title"
            required
          />
          <input
            type="number"
            name="price"
            value={newProduct.price}
            onChange={handleChange}
            placeholder="Price (₹)"
            required
          />
          <input
            type="text"
            name="category"
            value={newProduct.category}
            onChange={handleChange}
            placeholder="Category"
            required
          />
          <button type="submit" className="primary-btn">Add Product</button>
        </form>

        {/* Products Table */}
        <table className="products-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Price (₹)</th>
              <th>Category</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>{product.title}</td>
                <td>₹ {usdToInr(product.price)}</td>
                <td>{product.category}</td>
                <td>
                  <button className="primary-btn" onClick={() => handleEditClick(product)}>Edit</button>
                  <button className="secondary-btn" onClick={() => handleDelete(product.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Edit Modal */}
        {isModalOpen && (
          <div className="modal-overlay">
            <div className="modal-content">
              <h3>Edit Product</h3>
              <input
                type="text"
                name="title"
                value={editProductData.title}
                onChange={handleEditChange}
                placeholder="Product Title"
              />
              <input
                type="number"
                name="price"
                value={editProductData.price}
                onChange={handleEditChange}
                placeholder="Price (₹)"
              />
              <input
                type="text"
                name="category"
                value={editProductData.category}
                onChange={handleEditChange}
                placeholder="Category"
              />
              <div className="modal-buttons">
                <button className="primary-btn" onClick={handleEditSave}>Save</button>
                <button className="secondary-btn" onClick={handleModalClose}>Cancel</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
