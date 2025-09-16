import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {

  return (

    <nav className="navbar">
      <h2 className="logo">MyShop</h2>
      <div className="nav-links">

        <Link to="/" className="link">Home</Link>
        <Link to="/products" className="link">Products</Link>
        <Link to="/add" className="link">Add Product</Link>
        
      </div>
    </nav>
  );
};

export default Navbar;
