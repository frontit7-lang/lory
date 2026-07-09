import { useState } from "react";
import { Link } from "react-router-dom";
import { FiSearch, FiX } from "react-icons/fi";
import products from "../../data/products";
import "./SearchModal.css";

function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState("");

  if (!isOpen) return null;

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="search-overlay" onClick={onClose}>
      <div
        className="search-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="search-header">
          <div className="search-input">

            <FiSearch />

            <input
              type="text"
              placeholder="Search products..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
            />

          </div>

          <button onClick={onClose}>
            <FiX />
          </button>
        </div>

        <div className="search-results">

          {query === "" ? (
            <p className="empty">
              Start typing to search...
            </p>
          ) : filteredProducts.length === 0 ? (
            <p className="empty">
              No products found.
            </p>
          ) : (
            filteredProducts.map((product) => (
              <Link
                key={product.id}
                to={`/product/${product.id}`}
                className="search-item"
                onClick={onClose}
              >
                <img
                  src={product.image}
                  alt={product.name}
                />

                <div>
                  <h4>{product.name}</h4>
                  <p>${product.price}</p>
                </div>
              </Link>
            ))
          )}

        </div>
      </div>
    </div>
  );
}

export default SearchModal;