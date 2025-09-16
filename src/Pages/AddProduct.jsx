import React, { useState, useContext } from "react";
import { ProductContext } from "./ProductContext";

const AddProduct = () => {
  const { addProduct } = useContext(ProductContext);
  const [form, setForm] = useState({ title: "", price: "", image: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addProduct(form); 
    alert("Product Added Successfully!");
    setForm({ title: "", price: "", image: "" });
  };

  return (
    <div className="add-container">
      <h2 className="add-title">Add New Product</h2>
      <form onSubmit={handleSubmit} className="add-form">
        <input type="text" name="title" value={form.title} placeholder="Enter Product Name" onChange={handleChange} className="input-field" />
        <input type="number" name="price" value={form.price} placeholder="Enter Price" onChange={handleChange} className="input-field" />
        <input type="text" name="image" value={form.image} placeholder="Enter Image URL" onChange={handleChange} className="input-field"/>
        <button type="submit" className="submit-btn">Add Product</button>
      </form>
    </div>
  );
};

export default AddProduct;
