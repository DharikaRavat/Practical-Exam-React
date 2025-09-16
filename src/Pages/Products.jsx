import React, { useContext, useState } from "react";
import { ProductContext } from "./ProductContext";

const Products = () => {
  const { products } = useContext(ProductContext);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 6;

  const indexOfLast = currentPage * productsPerPage;
  const indexOfFirst = indexOfLast - productsPerPage;
  const currentProducts = products.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(products.length / productsPerPage);

  return (
    <div className="products-container">
      <h2 className="products-title">Our Products</h2>
      <div className="products-grid">
        {currentProducts.map((p) => (
          <div key={p.id} className="product-card">
            <img src={p.thumbnail || p.image} alt={p.title} className="product-img" />
            <h4 className="product-title">{p.title}</h4>
            <p className="product-price">${p.price}</p>
          </div>
        ))}
      </div>

      
      <div className="pagination">
        {(() => {
          const buttons = [];
          for (let i = 1; i <= totalPages; i++) {
            buttons.push(
              <button
                key={i}
                onClick={() => setCurrentPage(i)}
                className={`page-btn ${currentPage === i ? "active" : ""}`}
              >
                {i}
              </button>
            );
          }
          return buttons;
        })()}
      </div>
    </div>
  );
};

export default Products;
