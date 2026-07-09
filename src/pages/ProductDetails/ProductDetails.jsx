import { useState } from "react";
import { useParams } from "react-router-dom";
import products from "../../data/products";
import { useCart } from "../../context/CartContext";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const product = products.find((p) => p.id === parseInt(id));

  const [mainImage, setMainImage] = useState(product?.image);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <h2 className="not-found">Product not found</h2>
    );
  }

  const whatsappNumber = "YOUR_NUMBER_HERE";

  const whatsappMessage = `Hello, I want to order ${product.name} x${quantity}`;

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <div className="product-page">

      {/* TOP SECTION */}
      <div className="top-section">

        {/* LEFT - GALLERY */}
        <div className="gallery">

          <div className="main-image">
            <img src={mainImage} alt={product.name} />
          </div>

          <div className="thumbs">
            {product.images?.map((img, i) => (
              <img
                key={i}
                src={img}
                onClick={() => setMainImage(img)}
                className={mainImage === img ? "active" : ""}
              />
            ))}
          </div>

        </div>

        {/* RIGHT - INFO */}
        <div className="info">

          <h1>{product.name}</h1>

          <p className="rating">
            ⭐ {product.rating} ({product.reviews} reviews)
          </p>

          <p className="price">
            ${product.price}{" "}
            <span>${product.oldPrice}</span>
          </p>

          <p className="stock">
            {product.stock > 0 ? "In Stock" : "Out of Stock"}
          </p>

          {/* QUANTITY */}
          <div className="qty">
            <button onClick={() => setQuantity((q) => Math.max(1, q - 1))}>-</button>
            <span>{quantity}</span>
            <button onClick={() => setQuantity((q) => q + 1)}>+</button>
          </div>

          {/* ACTIONS */}
          <button
            className="add"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>

          <a href={whatsappLink} target="_blank" className="whatsapp">
            Buy on WhatsApp
          </a>

        </div>

      </div>
      {/* VIDEO SECTION */}
      {product.video && (
        <div className="video-section">
          <h2>Product Video</h2>

          <video controls className="video">
            <source src={product.video} type="video/mp4" />
            Your browser does not support video tag.
          </video>
        </div>
      )}


      

      {/* DESCRIPTION + SPECS */}
      <div className="bottom-section">

        <div className="description">
          <h2>Description</h2>
          <p>{product.description}</p>

          <ul>
            {product.features?.map((f, i) => (
              <li key={i}>✔ {f}</li>
            ))}
          </ul>
        </div>

        <div className="specs">
          <h2>Specifications</h2>

          {product.specifications &&
            Object.entries(product.specifications).map(([key, value], i) => (
              <div key={i} className="spec-row">
                <strong>{key}:</strong>
                <span>{value}</span>
              </div>
            ))}
        </div>

      </div>

      {/* RELATED PRODUCTS */}
      <div className="related">
        <h2>You May Also Like</h2>

        <div className="related-grid">
          {products
            .filter((p) => product.relatedProducts?.includes(p.id))
            .map((p) => (
              <div key={p.id} className="related-card">
                <img src={p.image} alt={p.name} />
                <h4>{p.name}</h4>
                <p>${p.price}</p>
              </div>
            ))}
        </div>

      </div>

    </div>
  );
}

export default ProductDetails;